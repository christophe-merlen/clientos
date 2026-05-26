"use client";

import { CalendarClock, Video } from "lucide-react";
import { useState } from "react";

import { MeetingDetailDialog } from "@/components/calendar/MeetingDetailDialog";
import { MeetingFormDialog } from "@/components/calendar/MeetingFormDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LocalToastViewport, useLocalToasts } from "@/components/ui/local-toast";
import {
  createMeeting,
  deleteMeeting,
  updateMeeting,
  type CreateMeetingInput,
} from "@/lib/actions";
import type { Client, Meeting } from "@/lib/types";

type CalendarClientProps = {
  clients: Client[];
  meetings: Meeting[];
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "long",
    weekday: "long",
  }).format(new Date(`${date}T12:00:00`));
}

function getClientName(clients: Client[], clientId: string) {
  return clients.find((client) => client.id === clientId)?.businessName ?? "Client";
}

export function CalendarClient({ clients, meetings }: CalendarClientProps) {
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);
  const { pushToast, toasts } = useLocalToasts();

  async function handleCreateMeeting(meeting: CreateMeetingInput) {
    try {
      await createMeeting(meeting);
      pushToast("Meeting added", "success");
    } catch {
      pushToast("Could not add meeting", "danger");
    }
  }

  async function handleUpdateMeeting(meeting: Meeting) {
    try {
      await updateMeeting(meeting);
      setSelectedMeeting(meeting);
      pushToast("Meeting updated", "success");
    } catch {
      pushToast("Could not update meeting", "danger");
    }
  }

  async function handleDeleteMeeting(meetingId: string) {
    try {
      await deleteMeeting(meetingId);
      setSelectedMeeting(null);
      pushToast("Meeting deleted", "danger");
    } catch {
      pushToast("Could not delete meeting", "danger");
    }
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase text-cyan-300">Schedule</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Calendar</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
            Upcoming meetings grouped as simple cards. They now persist to local SQLite.
          </p>
        </div>
        <MeetingFormDialog clients={clients} onCreate={handleCreateMeeting} />
      </header>

      {meetings.length > 0 ? (
        <section className="grid gap-4 lg:grid-cols-2">
          {meetings.map((meeting) => (
            <button
              className="block text-left"
              key={meeting.id}
              type="button"
              onClick={() => setSelectedMeeting(meeting)}
            >
              <Card className="rounded-md border border-white/10 bg-white/[0.055] shadow-xl shadow-black/20 backdrop-blur-xl transition-colors hover:bg-white/[0.075]">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 gap-4">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-cyan-300/10 text-cyan-200 ring-1 ring-cyan-300/20">
                        <CalendarClock className="size-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs uppercase text-zinc-500">{formatDate(meeting.date)}</p>
                        <h2 className="mt-2 text-base font-semibold text-white">{meeting.title}</h2>
                        <p className="mt-1 text-sm text-zinc-400">
                          {getClientName(clients, meeting.clientId)}
                        </p>
                      </div>
                    </div>
                    <Badge
                      className="border-cyan-300/20 bg-cyan-300/10 text-cyan-100"
                      variant="outline"
                    >
                      {meeting.time}
                    </Badge>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-md border border-white/10 bg-black/20 p-3">
                      <p className="text-xs text-zinc-500">Channel</p>
                      <p className="mt-1 flex items-center gap-2 text-sm text-zinc-200">
                        <Video className="size-3.5 text-cyan-300" />
                        {meeting.channel}
                      </p>
                    </div>
                    <div className="rounded-md border border-white/10 bg-black/20 p-3">
                      <p className="text-xs text-zinc-500">Duration</p>
                      <p className="mt-1 text-sm text-zinc-200">{meeting.duration}</p>
                    </div>
                    <div className="rounded-md border border-white/10 bg-black/20 p-3">
                      <p className="text-xs text-zinc-500">Focus</p>
                      <p className="mt-1 text-sm text-zinc-200">Client call</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-zinc-400">{meeting.notes}</p>
                </CardContent>
              </Card>
            </button>
          ))}
        </section>
      ) : (
        <div className="rounded-md border border-white/10 bg-white/[0.055] p-8 text-center backdrop-blur-xl">
          <p className="text-lg font-semibold text-white">No meetings yet</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-400">
            Add a meeting to give the calendar something to track.
          </p>
          <div className="mt-5">
            <Button
              className="border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]"
              variant="outline"
              onClick={() => pushToast("Use New Meeting to add one", "info")}
            >
              Calendar is clear
            </Button>
          </div>
        </div>
      )}
      <MeetingDetailDialog
        clients={clients}
        key={selectedMeeting?.id ?? "no-meeting-selected"}
        meeting={selectedMeeting}
        onDelete={handleDeleteMeeting}
        onOpenChange={(open) => !open && setSelectedMeeting(null)}
        onUpdate={handleUpdateMeeting}
        open={Boolean(selectedMeeting)}
      />
      <LocalToastViewport toasts={toasts} />
    </div>
  );
}
