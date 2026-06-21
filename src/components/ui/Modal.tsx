type ModalProps = {
  isOpen: boolean;
  title: string;
};

export default function Modal({ isOpen, title }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white text-black p-6 rounded-lg">
        <h2 className="text-xl font-bold">{title}</h2>
        <p>This is a modal.</p>
      </div>
    </div>
  );
}
