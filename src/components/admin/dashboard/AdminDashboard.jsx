import React from "react";
import WelcomeCard from "./WelcomCard";
import StudentCharts from "./StudentsChart";
import NoticeBoard from "./NoticeBoard";
import StatsCards from "./StatsCard";
import CalendarCard from "./CalendarCard ";


const AdminDashboard = () => {
  return (
    <div className="p-4 md:p-6 bg-gray-100 min-h-screen space-y-6 ">

      {/* TOP GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 ">

        {/* LEFT SECTION */}
        <div className=" lg:col-span-8 flex flex-col gap-6">
          <WelcomeCard />



          <div className="">
    <NoticeBoard />
</div>
        </div>

        {/* RIGHT SECTION */}
        <div className="lg:col-span-4 flex flex-col gap-6">

          <div className="flex w-full justify-between gap-3">
            <StatsCards />
              <StudentCharts />
          </div>

          <CalendarCard />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;