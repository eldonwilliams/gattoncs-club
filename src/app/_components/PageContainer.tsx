import React from "react";

interface PageContainerProps {
  className?: string;
  children?: React.ReactNode;
}

function PageContainer({ children, className, }: PageContainerProps) {
  return (
    <div className="flex justify-center pt-4">
      <div className={`flex min-h-screen w-full max-w-[750px] flex-col gap-2 px-4 sm:px-10 ${className}`}>
        {children}
      </div>
    </div>
  );
}

export default PageContainer;
