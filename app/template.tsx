/** ترنزیشن نرم بین صفحات — کاملاً CSS، بدون جاوااسکریپت */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="fx-page">{children}</div>;
}
