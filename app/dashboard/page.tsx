'use client';
export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#FFF9F2] flex items-center justify-center p-10">
      <div className="max-w-md w-full bg-white p-8 rounded-[3rem] shadow-xl text-center">
        <h1 className="text-3xl font-black text-[#0F172A]">Novus Care 主界面</h1>
        <p className="mt-4 text-slate-500">这里是 AI 医疗导航的核心功能区。积木拼接成功！</p>
        <button 
          onClick={() => window.location.href = '/'}
          className="mt-8 text-[#0F766E] font-bold underline"
        >
          返回欢迎页
        </button>
      </div>
    </div>
  );
}