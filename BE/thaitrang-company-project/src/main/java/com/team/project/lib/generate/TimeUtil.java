package com.team.project.lib.generate;

import java.text.SimpleDateFormat;
import java.time.Instant;
import java.util.Calendar;
import java.util.Date;

public class TimeUtil {
    public static long nanoTime(Instant now) {
        if (now == null)
            now = Instant.now();
        String timeString = now.getEpochSecond() + "" + now.getNano();
        return Long.parseLong(timeString);
    }

    public static long nanoTime() {
        return nanoTime(null);
    }

    public static Instant startOfHour(Instant now, int nextHours) {
        return startOfHour(now.toEpochMilli(), nextHours);
    }

    public static Instant startOfHour(long now, int nextHours) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(new Date(now));
        cal.set(Calendar.MILLISECOND, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.add(Calendar.HOUR, nextHours);
        return cal.getTime().toInstant();
    }

    public static Instant endOfHour(Instant now) {
        return endOfHour(now.toEpochMilli(), 0);
    }

    public static Instant endOfHour(long now, int nextHours) {
        Instant startOfNextHour = startOfHour(now, nextHours + 1);
        return startOfNextHour.minusNanos(1000);
    }

    public static Instant startOfDay(Instant now) {
        return startOfDay(now.toEpochMilli(), 0);
    }

    public static Instant startOfDay(long now, int nextDays) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(new Date(now));

        cal.add(Calendar.DAY_OF_MONTH, nextDays);
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        return cal.getTime().toInstant();
    }

    public static Instant endOfDay(Instant now) {
        return endOfDay(now.toEpochMilli(), 0);
    }

    public static Instant endOfDay(long now, int nextDays) {
        Instant startOfNextDay = startOfDay(now, nextDays + 1);
        return startOfNextDay.minusNanos(1000);
    }

    public static Instant startOfWeek(Instant now) {
        return startOfWeek(now.toEpochMilli(), 0);
    }

    public static Instant startOfWeek(long now, int nextWeeks) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(new Date(now));

        cal.set(Calendar.DAY_OF_WEEK, cal.getFirstDayOfWeek());
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        cal.add(Calendar.WEEK_OF_YEAR, nextWeeks);
        return cal.getTime().toInstant();
    }

    public static Instant endOfWeek(Instant now) {
        return endOfWeek(now.toEpochMilli(), 0);
    }

    public static Instant endOfWeek(long now, int nextWeeks) {
        Instant startOfNextWeek = startOfWeek(now, nextWeeks + 1);
        return startOfNextWeek.minusNanos(1000);
    }

    public static Instant startOfMonth(Instant now) {
        return startOfMonth(now.toEpochMilli(), 0);
    }

    public static Instant startOfMonth(long now, int nextMonths) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(new Date(now));

        cal.set(Calendar.DATE, 1);
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        cal.add(Calendar.MONTH, nextMonths);
        return cal.getTime().toInstant();
    }

    public static Instant endOfMonth(Instant now) {
        return endOfMonth(now.toEpochMilli(), 0);
    }

    public static Instant endOfMonth(long now, int nextMonths) {
        Instant startOfNextMonth = startOfMonth(now, nextMonths + 1);
        return startOfNextMonth.minusNanos(1000);
    }

    public static Instant startOfYear(Instant now) {
        return startOfYear(now.toEpochMilli(), 0);
    }

    public static Instant startOfYear(long now, int nextYears) {
        Calendar cal = Calendar.getInstance();
        cal.setTime(new Date(now));

        cal.set(Calendar.DAY_OF_YEAR, 1);
        cal.set(Calendar.HOUR_OF_DAY, 0);
        cal.set(Calendar.MINUTE, 0);
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        cal.add(Calendar.YEAR, nextYears);
        return cal.getTime().toInstant();
    }

    public static Instant endOfYear(Instant now) {
        return endOfYear(now.toEpochMilli(), 0);
    }

    public static Instant endOfYear(long now, int nextYears) {
        Instant startOfNextYear = startOfYear(now, nextYears + 1);
        return startOfNextYear.minusNanos(1000);
    }

    public static String formatTimeNow(String format) {
        return formatTime(System.currentTimeMillis(), format);
    }

    public static String formatTime(long milli, String format) {
        return formatTime(milli, format, Long.toString(milli));
    }

    public static String formatTime(long milli, String format, String defaultValue) {
        try {
            return new SimpleDateFormat(format).format(new Date(milli));
        } catch (Exception e) {
            return defaultValue;
        }
    }
}
