const withMutableVariable = (unsortedIntervals) => {
  let earliestAvailability = -Infinity;
  const intervals = unsortedIntervals.sort((a, b) => a.start - b.start);
  for (let i = 0; i < intervals.length; i++) {
    const { start, end } = intervals[i];
    if (start < earliestAvailability) return false;
    earliestAvailability = end;
  }

  return true;
};

const withoutMutableVariable = (intervals) => {
  intervals.sort((a, b) => a.start - b.start);
  for (let i = 1; i < intervals.length; i++) {
    const { end: earliestAvailability } = intervals[i - 1];
    const { start } = intervals[i];
    if (start < earliestAvailability) return false;
  }

  return true;
};

export const canAttendMeetings = withoutMutableVariable;
