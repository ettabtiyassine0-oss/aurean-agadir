import { resortContact } from "@/lib/content";

export default function LocationBar() {
  return (
    <div className="bg-sand py-6 text-center">
      <p className="text-[11px] tracking-[0.3em] uppercase text-deep-ocean font-light px-4">
        📍 &nbsp; {resortContact.address} &nbsp;·&nbsp;{" "}
        <span className="text-sunset-deep font-normal">{resortContact.phone}</span> &nbsp;·&nbsp;{" "}
        <span className="text-sunset-deep font-normal">{resortContact.email}</span>
      </p>
    </div>
  );
}
