export default function Loading() {
  return (
    <div className="page-loading">
      <div className="flex flex-col items-center space-y-4">
        <div className="loading-spinner"></div>
        <p className="text-[#C9A860] text-sm font-medium">Đang tải...</p>
      </div>
    </div>
  );
}
