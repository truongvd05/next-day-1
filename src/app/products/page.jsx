export default async function ProductsPage({ searchParams }) {
  const { page } = await searchParams;

  const currentPage = page ?? 1;

  return (
    <div>
      <h1>Trang sản phẩm</h1>
      <p>Khám phá bộ sưu tập sản phẩm đa dạng của chúng tôi — từ thời trang, điện tử, đồ gia dụng cho đến mỹ phẩm và thực phẩm nhập khẩu. Tất cả đều được kiểm định chất lượng nghiêm ngặt trước khi đến tay khách hàng.</p>
      <p>Trang hiện tại: {currentPage}</p>
    </div>
  );
}