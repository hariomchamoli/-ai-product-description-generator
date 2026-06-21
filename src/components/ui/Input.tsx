type InputProps = {
  label: string;
  placeholder?: string;
};

export default function Input({ label, placeholder }: InputProps) {
  return (
    <div className="flex flex-col gap-2">
      <label>{label}</label>
      <input placeholder={placeholder} className="border rounded-lg p-2" />
    </div>
  );
}
