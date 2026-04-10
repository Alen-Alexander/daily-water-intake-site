import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Link } from 'react-router-dom';

function IntakeList() {
  const user = useSelector(state => state.auth.user);
  const [intakes, setIntakes] = useLocalStorage(`intakes_${user?.id }`, []);
  const [currentPage, setCurrentPage] = useState(1);
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');

  const itemsPerPage = 1;

  
  const sortedIntakes = [...intakes].sort(
    (a, b) => new Date(b.date + " " + b.time) - new Date(a.date + " " + a.time)
  );

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentIntakes = sortedIntakes.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(sortedIntakes.length / itemsPerPage);

  
  const deleteIntake = (id) => {
    if (window.confirm('Delete this entry?')) {
      const updated = intakes.filter(intake => intake.id !== id);
      setIntakes(updated);

      const newTotalPages = Math.ceil(updated.length / itemsPerPage);
      if (currentPage > newTotalPages) {
        setCurrentPage(newTotalPages || 1);
      }
    }
  };

  
  const startEdit = (intake) => {
    setEditingId(intake.id);
    setEditValue(intake.quantity);
  };

  const saveEdit = (id) => {
    if (!editValue || Number(editValue) <= 0) {
      alert(" Enter valid quantity");
      return;
    }

    const updated = intakes.map(item =>
      item.id === id ? { ...item, quantity: Number(editValue) } : item
    );

    setIntakes(updated);
    setEditingId(null);
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-10">
        <div className="card p-4">
          <h3>
             Water Intake History 
            <span className="badge bg-primary ms-2">
              {intakes.length} total
            </span>
          </h3>
          
          {intakes.length === 0 ? (
            <div className="text-center py-5">
              <h5>
                No intakes yet. <Link to="/add">Add your first entry!</Link>
              </h5>
            </div>
          ) : (
            <>
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead className="table-dark">
                    <tr>
                      <th>Quantity</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentIntakes.map(intake => (
                      <tr key={intake.id}>
                        <td>
                          {editingId === intake.id ? (
                            <input
                              type="number"
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              className="form-control"
                            />
                          ) : (
                            <strong>{intake.quantity} ml</strong>
                          )}
                        </td>
                        <td>{intake.date}</td>
                        <td>{intake.time}</td>
                        <td>
                          {editingId === intake.id ? (
                            <button 
                              className="btn btn-sm btn-success me-2"
                              onClick={() => saveEdit(intake.id)}
                            >
                              Save
                            </button>
                          ) : (
                            <button 
                              className="btn btn-sm btn-outline-warning me-2"
                              onClick={() => startEdit(intake)}
                            >
                              Edit
                            </button>
                          )}

                          <button 
                            className="btn btn-sm btn-danger" 
                            onClick={() => deleteIntake(intake.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              
              {totalPages > 1 && (
                <div className="d-flex justify-content-between align-items-center mt-4">
                  <button 
                    className="btn btn-secondary" 
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => prev - 1)}
                  >
                    Previous
                  </button>

                  <span className="fw-bold">
                    Page {currentPage} of {totalPages}
                  </span>

                  <button 
                    className="btn btn-secondary" 
                    disabled={currentPage >= totalPages}
                    onClick={() => setCurrentPage(prev => prev + 1)}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default IntakeList;