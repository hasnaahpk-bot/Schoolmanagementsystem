import React from 'react'

const TEvents = () => {

    const events = [
  {
    id: 1,
    title: "Science Fair Setup",
    date: "2026-02-19",
    time: "09:00 AM",
    type: "Academic",
    location: "Main Hall",
  },
  {
    id: 2,
    title: "Staff Meeting",
    date: "2026-02-19",
    time: "02:30 PM",
    type: "Meeting",
    location: "Conference Room A",
  },
];

  return (
    <div>
<div class="h-screen bg-gray-100 p-6">

  <div class="flex justify-between items-center mb-6">
    <h1 class="text-xl font-semibold">Events</h1>

    <label
      for="addEventModal"
      class="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
    >
      + Add Event
    </label>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">

    <div class="bg-white rounded-xl shadow p-4">
      <h2 class="text-lg font-semibold mb-4">February 2026</h2>

      <div class="grid grid-cols-7 text-center  text-gray-500 mb-3">
        <div>Sun</div><div>Mon</div><div>Tue</div>
        <div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
      </div>

      <div class="grid grid-cols-7 gap-3 text-center text-sm">
        <div></div><div></div><div></div>
        <div>1</div><div>2</div><div>3</div><div>4</div>
        <div>5</div><div>6</div><div>7</div><div>8</div>
        <div>9</div><div>10</div><div>11</div><div>12</div>
        <div>13</div><div>14</div><div>15</div><div>16</div>
        <div>17</div><div>18</div>

        <div class="bg-blue-600 text-white rounded-lg font-semibold">19</div>

        <div>20</div><div>21</div><div>22</div><div>23</div>
        <div>24</div><div>25</div><div>26</div><div>27</div><div>28</div>
      </div>
    </div>

    <div class="lg:col-span-2 bg-white rounded-xl shadow p-6">
      <h2 class="text-lg font-semibold mb-4">Scheduled for Feb 19</h2>

      <div class="border rounded-lg p-4 mb-4 flex justify-between items-start">
        <div>
          <p class="text-sm text-gray-500 mb-1">09:00 AM</p>
          <h3 class="font-semibold">Science Fair Setup</h3>
          <p class="text-sm text-gray-600">📍 Main Hall – 2nd Floor</p>
        </div>
        <span class="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
          Academic
        </span>
      </div>

      <div class="border rounded-lg p-4 flex justify-between items-start">
        <div>
          <p class="text-sm text-gray-500 mb-1">02:30 PM</p>
          <h3 class="font-semibold">Staff Meeting</h3>
          <p class="text-sm text-gray-600">📍 Conference Room A</p>
        </div>
        <span class="text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
          Meeting
        </span>
      </div>
    </div>
  </div>
</div>

<input type="checkbox" id="addEventModal" class="hidden peer" />

<div class="fixed inset-0 bg-black/50 hidden peer-checked:flex items-center justify-center z-50">

  <div class="bg-white rounded-xl shadow-lg w-full max-w-md p-6 relative">

    <label
      for="addEventModal"
      class="absolute top-3 right-3 cursor-pointer text-gray-400 hover:text-gray-600"
    >
      ✕
    </label>

    <h2 class="text-lg font-semibold mb-4">Add Event</h2>

    <div class="space-y-4">
      <input
        type="text"
        placeholder="Event Title"
        class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <input
        type="date"
        class="w-full border rounded-lg px-3 py-2 text-sm"
      />

      <input
        type="time"
        class="w-full border rounded-lg px-3 py-2 text-sm"
      />

      <input
        type="text"
        placeholder="Location"
        class="w-full border rounded-lg px-3 py-2 text-sm"
      />

      <select class="w-full border rounded-lg px-3 py-2 text-sm">
        <option>Academic</option>
        <option>Meeting</option>
        <option>Sports</option>
        <option>Cultural</option>
      </select>

      <div class="flex justify-end gap-3 pt-2">
        <label
          for="addEventModal"
          class="cursor-pointer px-4 py-2 text-sm rounded-lg border"
        >
          Cancel
        </label>
        <button
          class="px-4 py-2 text-sm rounded-lg bg-primary text-white"
        >
          Save Event
        </button>
      </div>
    </div>
  </div>
</div>

    </div>
  )
}

export default TEvents