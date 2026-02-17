'use client';

import React, { useEffect, useState } from 'react';
import styles from './Timer.module.scss';

interface TimerProps {
  endTime: number
}

interface TimeLeft {
  hours: number
  minutes: number
  seconds: number
}

const calculateTimeLeft = (endTime: number): TimeLeft => {
  const difference = endTime - Date.now();

  if (difference <= 0) {
    return { hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    hours: Math.floor(difference / (1000 * 60 * 60)),
    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((difference % (1000 * 60)) / 1000),
  }
}

const formatTime = (value: number): string => {
  return value.toString().padStart(2, '0')
}

export const Timer: React.FC<TimerProps> = ({ endTime }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(endTime)
  )

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(endTime))
    }, 1000)

    return () => clearInterval(timer)
  }, [endTime])

  const isEnded =
    timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0

  if (isEnded) {
    return <span className={styles.timer}>Ended</span>
  }

  return (
    <div className={styles.timer}>
      {formatTime(timeLeft.hours)}h {formatTime(timeLeft.minutes)}m {formatTime(timeLeft.seconds)}s
    </div>
  )
}
