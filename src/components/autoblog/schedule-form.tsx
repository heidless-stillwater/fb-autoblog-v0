"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Calendar as CalendarIcon, Clock } from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

export function ScheduleForm() {
  const [date, setDate] = useState<Date>();
  const { toast } = useToast();
  
  const handleSchedule = () => {
    toast({
        title: "Feature Not Implemented",
        description: "Scheduling is a placeholder for now.",
    })
  }

  return (
    <div className="space-y-4">
        <div className="space-y-2">
            <Label>Topic for Scheduled Post</Label>
            <Input placeholder="e.g., Steampunk Fashion Trends" />
        </div>
        <div className="space-y-2">
            <Label>Date</Label>
            <Popover>
            <PopoverTrigger asChild>
                <Button
                variant={"outline"}
                className={cn(
                    "w-full justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                )}
                >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
                <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
                />
            </PopoverContent>
            </Popover>
        </div>
        <div className="space-y-2">
            <Label>Time</Label>
            <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input type="time" className="pl-10" />
            </div>
        </div>
        <Button className="w-full" onClick={handleSchedule}>Schedule Post</Button>
    </div>
  );
}
