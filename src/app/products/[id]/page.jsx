export default async function ProductDetailPage({ params }) {
  const { id } = await params;

  return (
    <div>
      <h1>Chi tiết sản phẩm</h1>
      <p>Chi tiết sản phẩm có mã: {id}</p>
    </div>
  );
}