import type { ChangeEvent, FormEvent } from 'react';
import { useCallback, useId, useRef, useState } from 'react';

import type { CreateContactMessageInput } from '@/lib/data-provider';
import { useDataProvider } from '@/lib/data-provider';
import { cn } from '@/lib/utils';

type InquiryType = CreateContactMessageInput['inquiry_type'];
type FieldName = 'name' | 'email' | 'phone' | 'place' | 'guests' | 'when' | 'kind' | 'message' | 'goal' | 'date' | 'time';
type Values = Record<FieldName, string>;
type Field = { name: FieldName; label: string; type: string; autoComplete: string; required: boolean };

export interface ContactDetailsFormProps {
  subject?: string;
  inquiryType?: InquiryType;
  fields?: 'basic' | 'event' | 'trial';
  className?: string;
}

const BASIC: Field[] = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', label: 'Your email', type: 'email', autoComplete: 'email', required: true },
  { name: 'message', label: 'Your message', type: 'textarea', autoComplete: 'off', required: true }
];

const EVENT: Field[] = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', label: 'Your email', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', required: false },
  { name: 'place', label: 'Where is the event?', type: 'text', autoComplete: 'off', required: true },
  { name: 'guests', label: 'How many guests, roughly?', type: 'number', autoComplete: 'off', required: true },
  { name: 'when', label: 'Date and time', type: 'text', autoComplete: 'off', required: true },
  { name: 'kind', label: 'What kind of event?', type: 'text', autoComplete: 'off', required: false },
  { name: 'message', label: 'Anything else', type: 'textarea', autoComplete: 'off', required: false }
];

const TRIAL: Field[] = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', required: true },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', required: true },
  { name: 'goal', label: 'Fitness goal', type: 'text', autoComplete: 'off', required: true },
  { name: 'date', label: 'Preferred visit date', type: 'date', autoComplete: 'off', required: true },
  { name: 'time', label: 'Preferred time', type: 'time', autoComplete: 'off', required: true }
];

const EMPTY: Values = { name: '', email: '', phone: '', place: '', guests: '', when: '', kind: '', message: '', goal: '', date: '', time: '' };

const MISSING: Record<FieldName, string> = {
  name: 'Please enter your name.',
  email: 'Please enter your email address.',
  phone: 'Please enter a phone number.',
  place: 'Please tell us where the event is.',
  guests: 'Please tell us roughly how many guests.',
  when: 'Please tell us the date and time.',
  kind: 'Please tell us what kind of event it is.',
  message: 'Please enter a message.',
  goal: 'Please tell us your fitness goal.',
  date: 'Please pick a date.',
  time: 'Please pick a time.'
};

function eventMessage( values: Values ): string {
  const lines = [
    `Where: ${ values.place.trim() }`,
    `Guests: ${ values.guests.trim() }`,
    `When: ${ values.when.trim() }`,
    values.kind.trim() && `Kind of event: ${ values.kind.trim() }`,
    values.phone.trim() && `Phone: ${ values.phone.trim() }`
  ].filter( Boolean );
  return values.message.trim() ? `${ lines.join( '\n' ) }\n\n${ values.message.trim() }` : lines.join( '\n' );
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function errorsOf( fields: Field[], values: Values ): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {};
  for ( const field of fields ) {
    if ( field.required && !values[field.name].trim() ) {
      errors[field.name] = MISSING[field.name];
    }
  }
  if ( fields.some( f => f.name === 'phone' && f.required ) && !errors.phone && !/^[+\d][\d\s-]{6,19}$/.test( values.phone.trim() ) ) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if ( fields.some( f => f.name === 'goal' ) && values.goal.trim().length > 300 ) {
    errors.goal = 'Please keep this under 300 characters.';
  }
  if ( fields.some( f => f.name === 'email' ) && !errors.email && ( !EMAIL.test( values.email.trim() ) || values.email.trim().length > 320 ) ) {
    errors.email = 'Please enter a valid email address.';
  }
  if ( !errors.name && values.name.trim().length > 200 ) {
    errors.name = 'Please keep your name under 200 characters.';
  }
  if ( !errors.message && values.message.trim().length > 8000 ) {
    errors.message = 'Please keep your message under 8,000 characters.';
  }
  return errors;
}

const lineClass = 'block w-full border-0 border-b bg-transparent p-0 pb-1 text-inherit outline-none [border-bottom-color:color-mix(in_srgb,currentColor_30%,transparent)] focus:[border-bottom-color:currentColor]';
const labelClass = cn(
  'pointer-events-none absolute left-0 top-0 text-small opacity-50 transition-all duration-200 motion-reduce:transition-none',
  'peer-placeholder-shown:top-6 peer-placeholder-shown:text-[length:inherit] peer-focus:top-0 peer-focus:text-small'
);

export function ContactDetailsForm( { subject = 'General', inquiryType = 'General Question', fields = 'basic', className = '' }: ContactDetailsFormProps ) {
  const list = fields === 'trial' ? TRIAL : fields === 'event' ? EVENT : BASIC;
  const id = useId();
  const data = useDataProvider();
  const { mutate, isPending } = data.useCreateContactMessage();
  const send = mutate as ( input: CreateContactMessageInput, options?: { onSuccess?: () => void } ) => void;
  const [ values, setValues ] = useState<Values>( EMPTY );
  const [ errors, setErrors ] = useState<Partial<Record<FieldName, string>>>( {} );
  const [ sent, setSent ] = useState( false );
  const refs = useRef<Partial<Record<FieldName, HTMLInputElement | HTMLTextAreaElement | null>>>( {} );

  const onChange = useCallback( ( event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement> ) => {
    const { name, value } = event.currentTarget;
    setValues( before => ( { ...before, [ name ]: value } ) );
  }, [] );

  const onSent = useCallback( () => {
    setSent( true );
  }, [] );

  const onSubmit = useCallback( ( event: FormEvent<HTMLFormElement> ) => {
    event.preventDefault();
    const found = errorsOf( list, values );
    setErrors( found );
    const first = list.find( field => found[field.name] );
    if ( first ) {
      refs.current[first.name]?.focus();
      return;
    }
    if ( fields === 'trial' ) {
      const v = { name: values.name.trim(), phone: values.phone.trim(), goal: values.goal.trim() };
      send( {
        name: v.name, email: '', subject, inquiry_type: inquiryType,
        message: `Goal: ${ v.goal }\nVisit: ${ values.date } at ${ values.time }\nPhone: ${ v.phone }`,
        phone: v.phone, fitness_goal: v.goal, visit_date: values.date, visit_time: values.time
      }, { onSuccess: onSent } );
      return;
    }
    const message = fields === 'event' ? eventMessage( values ) : values.message.trim();
    send( { name: values.name.trim(), email: values.email.trim(), subject, inquiry_type: inquiryType, message }, { onSuccess: onSent } );
  }, [ fields, inquiryType, list, onSent, send, subject, values ] );

  if ( sent ) {
    return <p className={ cn( 'm-0', className ) } role="status">{ fields === 'trial' ? 'Thanks — your free trial request is in. We will call you to confirm.' : 'Thanks — your message is on its way.' }</p>;
  }

  return (
    <form noValidate onSubmit={ onSubmit } className={ cn( 'flex w-full flex-col gap-[33px] lg:w-[calc(var(--col)*3_+_3.375rem)]', className ) }>
      { list.map( field => {
        const fieldId = `${ id }-${ field.name }`;
        const error = errors[field.name];
        const shared = {
          id: fieldId,
          name: field.name,
          value: values[field.name],
          onChange,
          placeholder: ' ',
          autoComplete: field.autoComplete,
          'aria-invalid': error ? true : undefined,
          'aria-describedby': error ? `${ fieldId }-error` : undefined
        };
        return (
          <div key={ field.name } className="relative pt-6">
            { field.type === 'textarea' ?
              <textarea { ...shared } ref={ el => { refs.current[field.name] = el; } } className={ cn( 'peer h-[104px] resize-none', lineClass ) } /> :
              <input { ...shared } min={ field.type === 'date' ? new Date().toISOString().slice( 0, 10 ) : undefined } ref={ el => { refs.current[field.name] = el; } } type={ field.type } className={ cn( 'peer', lineClass ) } /> }
            <label htmlFor={ fieldId } className={ labelClass }>{ field.label }{ field.required ? ' *' : '' }</label>
            { error && <p id={ `${ fieldId }-error` } className="m-0 mt-2 text-small">{ error }</p> }
          </div>
        );
      } ) }
      <div className="mt-[7px]">
        <button type="submit" disabled={ isPending } className="m-0 cursor-pointer border-0 border-b border-current bg-transparent p-0 text-inherit disabled:opacity-50">
          { isPending ? 'Sending…' : 'Send' }
        </button>
      </div>
    </form>
  );
}
