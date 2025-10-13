"use client";

export default function ChatSidebar() {
  return (
    <div className="bg-[#F5F3F0] border-r border-gray-200 p-4 w-full h-full">
      <h2 className="text-lg font-semibold mb-4 text-[#5D1555] truncate">Last AI Chats</h2>
      <div className="space-y-3">
        <div className="p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <p className="font-medium text-sm truncate">Physics Concepts</p>
          <p className="text-xs text-gray-500 truncate">Yesterday at 2:30 PM</p>
        </div>
        <div className="p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <p className="font-medium text-sm truncate">Math Problem Help</p>
          <p className="text-xs text-gray-500 truncate">Oct 12, 2023</p>
        </div>
        <div className="p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <p className="font-medium text-sm truncate">Chemistry Questions</p>
          <p className="text-xs text-gray-500 truncate">Oct 10, 2023</p>
        </div>
        <div className="p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <p className="font-medium text-sm truncate">Biology Discussion</p>
          <p className="text-xs text-gray-500 truncate">Oct 8, 2023</p>
        </div>
      </div>
    </div>
  );
}