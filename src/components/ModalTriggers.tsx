type ModalProps = {
  image: string;
  onClose: () => void;
};

export default function Modal({ image, onClose }: ModalProps) {
  return (
    <div className="modal active" onClick={(e) => {
      if (e.target === e.currentTarget) {
        onClose();
      }
    }}>
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>
          <span>×</span>
        </button>

        <img src={image} alt="詳細画像" />
      </div>
    </div>
  );
}