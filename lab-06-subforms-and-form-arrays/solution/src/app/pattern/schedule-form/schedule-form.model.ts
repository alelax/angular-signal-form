/* TODO 1: Create a Schedule item interface for conference schedule entries

  Welcome to Lab 06 - Subforms and Form Arrays!

  In previous labs, you worked with flat form structures where all fields were at the
  same level. But real-world applications often need nested data structures and
  repeatable sections - like a conference with multiple schedule items!

  This lab teaches you how to:
  - Create reusable subform components
  - Work with form arrays (collections of form items)
  - Add and remove items dynamically
  - Apply validation to array items
  - Build complex nested form structures

  The scenario:
  You're enhancing the conference form to include a schedule. Each conference can have
  multiple schedule items (sessions, talks, workshops). Each schedule item has:
  - Title: The name of the session (e.g., "Angular Signals Workshop")
  - Start time: When the session begins (e.g., "09:00")
  - End time: When the session ends (e.g., "12:00")
  - Description: Details about the session

  Your task:
  Create a TypeScript interface to model a single schedule item.

  Implementation:
  export interface ScheduleFormModel {
    title: string;
    startTime: string;
    endTime: string;
    description: string;
  }

  NEXT: Switch to schedule-form.ts and continue with TODO 2
*/
export interface ScheduleFormModel {
  title: string;
  startTime: string;
  endTime: string;
  description: string;
}
