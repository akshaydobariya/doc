const ConfirmModal = () => {
  const handleDelete = () => {
    // Handle the delete logic here
    console.log("Delete button clicked");
  };

  return (
    <div className="text-center">
      <button
        className="trigger-btn"
        data-toggle="modal"
        data-target="#myModal"
      >
        Click to Open Confirm Modal
      </button>

      <div className="modal fade" id="myModal" tabIndex="-1" role="dialog">
        <div className="modal-dialog modal-confirm" role="document">
          <div className="modal-content">
            <div className="modal-header flex-column">
              <div className="icon-box">
                <i className="material-icons">&#xE5CD;</i>
              </div>
              <h4 className="modal-title w-100">Are you sure?</h4>
              <button
                type="button"
                className="close"
                data-dismiss="modal"
                aria-hidden="true"
              >
                &times;
              </button>
            </div>
            <div className="modal-body">
              <p>
                Do you really want to delete these records? This process cannot
                be undone.
              </p>
            </div>
            <div className="modal-footer justify-content-center">
              <button
                type="button"
                className="btn btn-secondary"
                data-dismiss="modal"
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
