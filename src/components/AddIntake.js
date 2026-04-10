import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { format } from 'date-fns';

function AddIntake() {
  const user = useSelector(state => state.auth.user);
  const [intakes, setIntakes] = useLocalStorage(`intakes_${user?.id || 'guest'}`, []);
  const [quantity, setQuantity] = useState('');
  const navigate = useNavigate();
  
  const today = format(new Date(), 'yyyy-MM-dd');

  const hasTodayEntry = intakes.some(intake => intake.date === today);

  const handleAdd = () => {
    if (hasTodayEntry) {
      alert(' You can only add 1 entry per day!');
      return;
    }

    if (!quantity || Number(quantity) <= 0) {
      alert(' Enter valid quantity!');
      return;
    }

    if (Number(quantity) > 10000) {
      alert(" Too much water!");
      return;
    }

    const newIntake = {
      id: crypto.randomUUID(),
      quantity: Number(quantity),
      date: today,
      time: new Date().toLocaleTimeString()
    };
    
    setIntakes(prev => [newIntake, ...prev]);
    alert(' Added! Check List page.');
    setQuantity('');
    navigate('/list');
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card p-4">
          <h3> Add Water Intake</h3>

          <p>
            <small>
              Today: {today} 
              {hasTodayEntry && ' — You already added today '}
            </small>
          </p>
          
          <input
            type="number"
            className="form-control mb-3"
            placeholder="Quantity (ml)"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            disabled={hasTodayEntry}
          />
          
          <button 
            className="btn btn-primary w-100" 
            onClick={handleAdd}
            disabled={hasTodayEntry || !quantity}
          >
            {hasTodayEntry ? ' Entry Added Today' : 'Add Intake'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddIntake;