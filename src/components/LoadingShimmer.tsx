export function LoadingShimmer() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6" aria-busy="true" aria-label="Loading Guwahati air quality data">
      {/* Greeting shimmer */}
      <div className="space-y-2">
        <div className="h-8 w-64 rounded-xl shimmer-block" />
        <div className="h-4 w-80 max-w-full rounded-lg shimmer-block" />
      </div>

      {/* Hero + Advice grid shimmer */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 glass-surface rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="h-44 w-44 rounded-full shimmer-block shrink-0" />
            <div className="flex-1 w-full space-y-3">
              <div className="h-6 w-28 rounded-lg shimmer-block" />
              <div className="h-8 w-48 rounded-xl shimmer-block" />
              <div className="h-4 w-full max-w-xs rounded-lg shimmer-block" />
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="h-24 rounded-2xl shimmer-block" />
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 glass-surface rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="h-6 w-48 rounded-lg shimmer-block" />
          <div className="h-11 w-full rounded-xl shimmer-block" />
          <div className="space-y-3">
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="h-20 rounded-2xl shimmer-block" />
            ))}
          </div>
        </div>
      </div>

      {/* Map + Forecast shimmer */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 h-96 rounded-3xl shimmer-block" />
        <div className="lg:col-span-5 h-96 rounded-3xl shimmer-block" />
      </div>
    </div>
  );
}
