export default function Modal(){
    return (
        <>
        <div className="modal" id="modal-1">
            <div className="modal-content">
                <button className="close-btn" data-modal="1">
                    <i className="fa-solid fa-xmark" style={{ color: "#5b370d" }}></i>
                </button>
                <img src="/assets/img/titlelogo/cafe_detail.jpg"/>
            </div>
        </div>

        <div className="modal" id="modal-2">
            <div className="modal-content">
                <button className="close-btn" data-modal="2">
                    <i className="fa-solid fa-xmark" style={{ color: "#5b370d" }}></i>
                </button>
                <img src="/assets/img/titlelogo/shrine_detail.jpg"/>
            </div>
        </div>

        <div className="modal" id="modal-3">
            <div className="modal-content">
                <button className="close-btn" data-modal="3">
                    <i className="fa-solid fa-xmark" style={{ color: "#5b370d" }}></i>
                </button>
                <img src="/assets/img/titlelogo/park_detail.jpg"/>
            </div>
        </div>

        <div className="modal" id="modal-4">
            <div className="modal-content">
                <button className="close-btn" data-modal="4">
                    <i className="fa-solid fa-xmark" style={{ color: "#5b370d" }}></i>
                </button>
                <img src="/assets/img/titlelogo/reactor_detail.jpg"/>
            </div>
        </div>
        </>
    );
}