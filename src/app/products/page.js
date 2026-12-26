import PageHeader from "@/components/common/PageHeader";
import ShopExplorer from "@/components/products/ShopExplorer";
import { PACK_SIZES, products, sizeList } from "@/data/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Products",
  description:
    `The RANTHAM range of blended masalas and pure spice powders in ${sizeList(PACK_SIZES)} packs. Add products to your enquiry list for trade prices.`,
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Our product range"
        text={`${products.length} masalas and spice powders in ${sizeList(PACK_SIZES)} packs. Add what you need to your enquiry list and we’ll reply with trade prices.`}
        trail={[{ label: "Products" }]}
      />
      <ShopExplorer />
    </>
  );
}
