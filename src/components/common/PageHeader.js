import Breadcrumbs from "./Breadcrumbs";

/** Title band for inner pages. */
export default function PageHeader({ title, text, trail, children }) {
  return (
    <div className="border-b border-sand">
      <div className="wrap pt-5 pb-10 lg:pt-7 lg:pb-14">
        <Breadcrumbs trail={trail ?? [{ label: title }]} />
        <h1 className="mt-6 max-w-4xl text-title text-forest lg:mt-9 lg:text-[3.6rem]">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-lead text-ash">{text}</p>}
        {children}
      </div>
    </div>
  );
}
