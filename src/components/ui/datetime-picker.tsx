import * as React from "react";
import { format, setHours, setMinutes } from "date-fns";
import { CalendarIcon, Clock } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface DateTimePickerProps {
  value: string; // yyyy-MM-ddTHH:mm
  onChange: (value: string) => void;
  className?: string;
  minDate?: Date;
}

export function DateTimePicker({ value, onChange, className, minDate }: DateTimePickerProps) {
  const parse = (v: string): Date | undefined => {
    if (!v) return undefined;
    const d = new Date(v);
    return isNaN(d.getTime()) ? undefined : d;
  };

  const date = parse(value);

  const setDatePart = (d: Date | undefined) => {
    if (!d) return;
    const current = date ?? new Date();
    const next = new Date(d);
    next.setHours(current.getHours(), current.getMinutes(), 0, 0);
    emit(next);
  };

  const setHour = (hour: string) => {
    const current = date ?? new Date();
    const next = setHours(current, parseInt(hour, 10));
    emit(next);
  };

  const setMinute = (minute: string) => {
    const current = date ?? new Date();
    const next = setMinutes(current, parseInt(minute, 10));
    emit(next);
  };

  const emit = (d: Date) => {
    const pad = (n: number) => String(n).padStart(2, "0");
    onChange(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`);
  };

  const setNow = () => {
    const now = new Date();
    if (minDate && now < minDate) {
      emit(new Date(minDate));
    } else {
      emit(now);
    }
  };

  const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"));
  const minutes = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, "0"));

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-full justify-start text-left font-normal h-10 px-3",
            !date && "text-muted-foreground",
            className
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4 opacity-70" />
          {date ? (
            <span className="flex items-center gap-2">
              {format(date, "dd MMM yyyy")}
              <Clock className="h-3 w-3 opacity-60" />
              {format(date, "HH:mm")}
            </span>
          ) : (
            <span>Pick date & time</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <div className="p-3 pointer-events-auto">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDatePart}
            initialFocus
            disabled={minDate ? { before: minDate } : undefined}
            className={cn("p-3 pointer-events-auto")}
          />
          <div className="border-t border-border p-3 flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Time</span>
            </div>
            <Select value={date ? String(date.getHours()).padStart(2, "0") : undefined} onValueChange={setHour}>
              <SelectTrigger className="h-8 w-[72px]">
                <SelectValue placeholder="HH" />
              </SelectTrigger>
              <SelectContent>
                {hours.map((h) => (
                  <SelectItem key={h} value={h}>{h}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span className="text-muted-foreground">:</span>
            <Select value={date ? String(date.getMinutes()).padStart(2, "0") : undefined} onValueChange={setMinute}>
              <SelectTrigger className="h-8 w-[72px]">
                <SelectValue placeholder="MM" />
              </SelectTrigger>
              <SelectContent>
                {minutes.map((m) => (
                  <SelectItem key={m} value={m}>{m}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button type="button" variant="ghost" size="sm" className="h-8 ml-auto text-xs" onClick={setNow}>
              Now
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
