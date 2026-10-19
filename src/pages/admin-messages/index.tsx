import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AdminPage } from "@/components/admin-page";
import { useDataProvider, type ContactMessage } from "@/lib/data-provider";
import { useFilters, type MessageTab } from "@/lib/filter-context";
import { MessagesTable } from "./components/messages-table";
import { MessageDetailPanel } from "./components/message-detail-panel";
import { MessagesBlankslate } from "./components/messages-blankslate";

export default function AdminMessages() {
  const { messageTab, setMessageTab } = useFilters();
  const [selected, setSelected] = useState<ContactMessage | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);

  const { useMessages, useUpdateMessageStatus } = useDataProvider();
  const { data: messages } = useMessages({ tab: messageTab });
  const { mutate: updateStatus } = useUpdateMessageStatus();

  const openPanel = (message: ContactMessage) => {
    setSelected(message);
    setPanelOpen(true);
    if (message.status === "new") {
      updateStatus({ id: message.id, status: "read" });
    }
  };

  const queryClient = useQueryClient();
  useEffect(() => {
    if (typeof Notification !== "undefined" && Notification.permission === "default") {
      Notification.requestPermission().catch(() => {});
    }
    const channel = supabase
      .channel("new-enquiries")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "contact_messages" }, (payload) => {
        const row = payload.new as { name?: string; subject?: string };
        const text = `New ${row.subject === "Free trial" ? "free trial request" : "message"} from ${row.name ?? "someone"}`;
        toast.success(text);
        if (typeof Notification !== "undefined" && Notification.permission === "granted") {
          new Notification("Iron Room Gym", { body: text });
        }
        queryClient.invalidateQueries({ queryKey: ["messages"] });
      })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [queryClient]);

  const newCount = messages.filter((m) => m.status === "new").length;
  useEffect(() => {
    document.title = newCount ? `(${newCount}) Enquiries` : "Enquiries";
  }, [newCount]);

  const isEmpty = messages.length === 0;

  return (
    <AdminPage
      title="Enquiries"
      description="Free trial requests and messages. Call them, then mark whether they joined."
    >
      <Tabs
        value={messageTab}
        onValueChange={(v) => setMessageTab(v as MessageTab)}
      >
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="new">New</TabsTrigger>
          <TabsTrigger value="read">Read</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="mt-6">
        {isEmpty ? (
          <MessagesBlankslate />
        ) : (
          <MessagesTable messages={messages} onSelect={openPanel} />
        )}
      </div>

      <MessageDetailPanel
        message={selected}
        open={panelOpen}
        onOpenChange={setPanelOpen}
      />
    </AdminPage>
  );
}
