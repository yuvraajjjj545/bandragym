import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/base/badge";
import { useEffect, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useDataProvider,
  type ContactMessage,
  type MemberStatus,
} from "@/lib/data-provider";

export const MEMBER_LABELS: Record<MemberStatus, string> = {
  pending: "Not contacted yet",
  contacted: "Contacted",
  joined: "Joined",
  not_joined: "Didn't join",
};
import { formatMessageDateLong } from "../lib";

export function MessageDetailPanel({
  message,
  open,
  onOpenChange,
}: {
  message: ContactMessage | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { useUpdateMessageStatus, useUpdateMember } = useDataProvider();
  const { mutate, isPending } = useUpdateMessageStatus();
  const { mutate: updateMember } = useUpdateMember();
  const [memberStatus, setMemberStatus] = useState<MemberStatus>("pending");
  const [notes, setNotes] = useState("");
  useEffect(() => {
    setMemberStatus(message?.member_status ?? "pending");
    setNotes(message?.owner_notes ?? "");
  }, [message]);
  const digits = (message?.phone ?? "").replace(/[^\d+]/g, "");
  const wa = digits.replace(/^\+/, "");

  const archive = () => {
    if (!message) return;
    mutate({ id: message.id, status: "archived" });
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full gap-0 overflow-y-auto sm:max-w-md"
      >
        {message && (
          <>
            <SheetHeader className="space-y-1 text-left">
              <SheetTitle className="text-lg font-semibold">
                {message.name}
              </SheetTitle>
              {message.email && (
                <a
                  href={`mailto:${message.email}`}
                  className="block text-sm text-muted-foreground hover:text-foreground"
                >
                  {message.email}
                </a>
              )}
              {message.phone && (
                <p className="text-sm text-muted-foreground">{message.phone}</p>
              )}
            </SheetHeader>

            {message.phone && (
              <div className="mt-4 flex gap-2">
                <Button asChild className="flex-1">
                  <a href={`tel:${digits}`}>Call</a>
                </Button>
                <Button asChild variant="outline" className="flex-1">
                  <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer">WhatsApp</a>
                </Button>
              </div>
            )}

            {message.inquiry_type === "Free trial" && (
              <>
                <Separator className="my-6" />
                <dl className="space-y-2 text-sm">
                  <div><dt className="text-muted-foreground">Fitness goal</dt><dd className="text-foreground">{message.fitness_goal || "—"}</dd></div>
                  <div><dt className="text-muted-foreground">Preferred visit</dt><dd className="text-foreground">{message.visit_date || "—"} {message.visit_time && `at ${message.visit_time}`}</dd></div>
                </dl>
                <Separator className="my-6" />
                <div className="space-y-3">
                  <p className="text-sm font-medium text-foreground">Did they join?</p>
                  <Select
                    value={memberStatus}
                    onValueChange={(v) => {
                      setMemberStatus(v as MemberStatus);
                      updateMember({ id: message.id, member_status: v as MemberStatus });
                    }}
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {(Object.keys(MEMBER_LABELS) as MemberStatus[]).map((k) => (
                        <SelectItem key={k} value={k}>{MEMBER_LABELS[k]}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Textarea
                    placeholder="Notes (e.g. called Monday, coming Saturday)"
                    value={notes}
                    maxLength={2000}
                    onChange={(e) => setNotes(e.target.value)}
                    onBlur={() => {
                      if (notes !== (message.owner_notes ?? "")) updateMember({ id: message.id, owner_notes: notes });
                    }}
                  />
                </div>
              </>
            )}

            <Separator className="my-6" />

            <div className="space-y-2">
              <Badge color="gray">{message.inquiry_type}</Badge>
              <p className="text-sm font-medium text-foreground">
                {message.subject}
              </p>
              <p className="text-sm text-muted-foreground tabular-nums">
                {formatMessageDateLong(message.created_at)}
              </p>
            </div>

            <Separator className="my-6" />

            <blockquote className="border-l-2 border-border bg-muted/50 px-4 py-3 text-sm text-foreground text-pretty">
              {message.message}
            </blockquote>

            <Separator className="my-6" />

            <Button
              variant="ghost"
              className="w-full rounded-md hover:text-destructive"
              onClick={archive}
              disabled={isPending}
            >
              Archive
            </Button>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
