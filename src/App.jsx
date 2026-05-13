import { useMemo, useState } from 'react';

export default function ReviewDashboard() {
  const [selectedProduct, setSelectedProduct] = useState('All Products');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [hoveredSegment, setHoveredSegment] = useState(null);

  const products = [
    'All Products',
    'Wireless Earbuds',
    'Sports Shoes',
    'Smart Watch',
    'Bluetooth Speaker',
    'Gaming Mouse',
    'Laptop Backpack',
  ];

  const productMetrics = {
    'All Products': {
      totalReviews: '128,430',
      positiveReviews: '92,100',
      neutralReviews: '23,900',
      negativeReviews: '12,430',
      rating: '4.2 / 5',
      revenue: '$2.4M',
      positivePercent: '72%',
      aiSummary:
        'Overall customer sentiment is positive across most products.',
    },
    'Wireless Earbuds': {
      totalReviews: '32,400',
      positiveReviews: '26,300',
      neutralReviews: '3,000',
      negativeReviews: '3,100',
      rating: '4.6 / 5',
      revenue: '$620K',
      positivePercent: '81%',
      aiSummary:
        'Customers appreciate sound quality and comfort, though charging issues and battery drain are recurring complaints.',
    },
    'Sports Shoes': {
      totalReviews: '18,220',
      positiveReviews: '15,120',
      neutralReviews: '1,700',
      negativeReviews: '1,400',
      rating: '4.5 / 5',
      revenue: '$410K',
      positivePercent: '83%',
      aiSummary:
        'Sports Shoes receive excellent feedback for comfort and durability.',
    },
    'Smart Watch': {
      totalReviews: '9,120',
      positiveReviews: '4,300',
      neutralReviews: '1,300',
      negativeReviews: '3,520',
      rating: '2.9 / 5',
      revenue: '$180K',
      positivePercent: '47%',
      aiSummary:
        'Customers report dissatisfaction with battery life and laggy UI.',
    },
  };

  const reviews = [
    {
      customer: 'Rahul Sharma',
      product: 'Wireless Earbuds',
      platform: 'Amazon',
      rating: '1★',
      sentiment: 'Negative',
      review: 'Battery drains too quickly and charging case stopped working.',
    },
    {
      customer: 'Priya Nair',
      product: 'Sports Shoes',
      platform: 'Flipkart',
      rating: '5★',
      sentiment: 'Positive',
      review: 'Excellent comfort and quality. Delivery was super fast.',
    },
  ];

  const filteredReviews = useMemo(() => {
    if (selectedProduct === 'All Products') {
      return reviews;
    }

    return reviews.filter((review) => review.product === selectedProduct);
  }, [selectedProduct]);

  const currentMetrics =
    productMetrics[selectedProduct] || productMetrics['All Products'];

  const pieSegments = [
    {
      label: 'Positive',
      value: currentMetrics.positiveReviews,
      percentage: currentMetrics.positivePercent,
    },
    {
      label: 'Neutral',
      value: currentMetrics.neutralReviews,
      percentage: '18%',
    },
    {
      label: 'Negative',
      value: currentMetrics.negativeReviews,
      percentage: '10%',
    },
  ];

  const hoveredData = pieSegments.find(
    (segment) => segment.label === hoveredSegment
  );

  const stats = [
    {
      title: 'Revenue',
      value: currentMetrics.revenue,
      change: '+18.2%',
    },
    {
      title: 'Total Reviews',
      value: currentMetrics.totalReviews,
      change: '+12.5%',
    },
    {
      title: 'Positive Reviews',
      value: currentMetrics.positiveReviews,
      change: '+8.2%',
    },
    {
      title: 'Neutral Reviews',
      value: currentMetrics.neutralReviews,
      change: '+2.1%',
    },
    {
      title: 'Negative Reviews',
      value: currentMetrics.negativeReviews,
      change: '+3.2%',
    },
    {
      title: 'Average Rating',
      value: currentMetrics.rating,
      change: '+0.4',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex text-gray-900">
      <aside
        className={`${
          isSidebarOpen ? 'w-72' : 'w-20'
        } hidden lg:flex flex-col bg-white border-r p-6 transition-all duration-300`}
      >
        <div className="flex items-center justify-between mb-8">
          {isSidebarOpen && (
            <div>
              <h2 className="text-2xl font-bold">Products</h2>
              <p className="text-sm text-gray-500 mt-1">
                Product-wise analytics
              </p>
            </div>
          )}

          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="h-10 w-10 rounded-xl border bg-gray-50"
          >
            {isSidebarOpen ? '←' : '→'}
          </button>
        </div>

        <div className="space-y-3">
          {products.map((product) => (
            <button
              key={product}
              onClick={() => setSelectedProduct(product)}
              className={`w-full rounded-2xl px-4 py-3 border transition flex items-center justify-center ${
                selectedProduct === product
                  ? 'bg-black text-white border-black'
                  : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
              }`}
            >
              {isSidebarOpen ? (
                product
              ) : (
                <span className="font-semibold text-sm text-center">
                  {product
                    .split(' ')
                    .map((word) => word.charAt(0))
                    .join('')}
                </span>
              )}
            </button>
          ))}
        </div>
      </aside>

      <main className="flex-1 p-6 overflow-hidden">
        <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
          <div>
            <h1 className="text-4xl font-bold">
              {selectedProduct === 'All Products'
                ? 'Review Intelligence Dashboard'
                : `${selectedProduct} Analytics`}
            </h1>

            <p className="text-gray-500 mt-2">
              Ecommerce review analytics platform
            </p>
          </div>

          <div className="flex gap-3">
            <button className="px-4 py-2 rounded-2xl border bg-white">
              Export Report
            </button>

            <button className="px-4 py-2 rounded-2xl bg-black text-white">
              Connect Platform
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-5 mb-8">
          {stats.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-3xl p-6 border shadow-sm"
            >
              <p className="text-sm text-gray-500 text-center">
                {item.title}
              </p>

              <div className="flex flex-col items-center justify-center mt-4 text-center gap-3">
                <h2 className="text-2xl xl:text-3xl font-bold break-words leading-tight">
                  {item.value}
                </h2>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs xl:text-sm font-medium text-green-600 inline-flex items-center justify-center">
                  {item.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-3xl p-6 border shadow-sm">
            <h2 className="text-2xl font-semibold">
              Sentiment Distribution
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Live sentiment breakdown for {selectedProduct}
            </p>

            <div className="flex items-center justify-center mt-10">
              <div className="relative">
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-28 cursor-pointer z-20"
                  onMouseEnter={() => setHoveredSegment('Positive')}
                  onMouseLeave={() => setHoveredSegment(null)}
                />

                <div
                  className="absolute bottom-6 left-4 w-24 h-24 cursor-pointer z-20"
                  onMouseEnter={() => setHoveredSegment('Neutral')}
                  onMouseLeave={() => setHoveredSegment(null)}
                />

                <div
                  className="absolute bottom-6 right-4 w-24 h-24 cursor-pointer z-20"
                  onMouseEnter={() => setHoveredSegment('Negative')}
                  onMouseLeave={() => setHoveredSegment(null)}
                />

                <div
                  className="h-72 w-72 rounded-full transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    background:
                      'conic-gradient(#111827 0% 72%, #6B7280 72% 90%, #D1D5DB 90% 100%)',
                  }}
                >
                  <div className="flex h-full w-full items-center justify-center relative">
                    <div className="h-40 w-40 rounded-full bg-white flex flex-col items-center justify-center shadow-lg z-10">
                      <span className="text-4xl font-bold">
                        {hoveredData?.percentage || currentMetrics.positivePercent}
                      </span>

                      <span className="text-sm text-gray-500 mt-1">
                        {hoveredSegment || 'Positive'}
                      </span>
                    </div>
                  </div>
                </div>

                {hoveredData && (
                  <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 rounded-2xl bg-black text-white px-5 py-3 shadow-xl text-center min-w-[180px] z-30">
                    <p className="text-sm text-gray-300">
                      {hoveredData.label} Reviews
                    </p>

                    <h3 className="text-2xl font-bold mt-1">
                      {hoveredData.value}
                    </h3>

                    <p className="text-sm text-gray-300 mt-1">
                      {hoveredData.percentage}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border shadow-sm">
            <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-semibold">
                  Revenue Performance
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Monthly revenue trend for {selectedProduct}
                </p>
              </div>
            </div>

            <div className="h-72 flex items-end gap-4">
              {[45, 60, 55, 80, 72, 95, 88].map((height, index) => (
                <div
                  key={index}
                  className="flex-1 flex flex-col items-center gap-3"
                >
                  <div
                    className="w-full rounded-t-2xl bg-black"
                    style={{ height: `${height * 2}px` }}
                  />

                  <span className="text-xs text-gray-500">
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'][index]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border shadow-sm overflow-hidden">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-semibold">Recent Reviews</h2>

              <p className="text-sm text-gray-500 mt-1">
                Monitor and prioritize customer feedback
              </p>
            </div>

            <select
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="px-4 py-2 border rounded-2xl"
            >
              {products.map((product) => (
                <option key={product} value={product}>
                  {product}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse">
              <thead>
                <tr className="border-b text-left">
                  <th className="pb-4">Customer</th>
                  <th className="pb-4">Product</th>
                  <th className="pb-4">Platform</th>
                  <th className="pb-4">Rating</th>
                  <th className="pb-4">Sentiment</th>
                  <th className="pb-4">Review</th>
                </tr>
              </thead>

              <tbody>
                {filteredReviews.map((review, index) => (
                  <tr
                    key={`${review.customer}-${index}`}
                    className="border-b last:border-none"
                  >
                    <td className="py-5">{review.customer}</td>
                    <td className="py-5">{review.product}</td>
                    <td className="py-5">{review.platform}</td>
                    <td className="py-5">{review.rating}</td>
                    <td className="py-5">{review.sentiment}</td>
                    <td className="py-5 text-gray-600 max-w-md">
                      {review.review}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <button className="fixed bottom-6 right-6 z-50 rounded-2xl bg-black px-5 py-3 text-white shadow-xl hover:opacity-90 transition">
          ✦ Ask AI Assistant
        </button>
      </main>
    </div>
  );
}
