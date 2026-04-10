import { useState } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { useSelector } from 'react-redux';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { format, isSameDay, parseISO } from 'date-fns';
import { Link } from 'react-router-dom';


function DateCompare() {
  const user = useSelector(state => state.auth.user);
  const [intakes] = useLocalStorage(`intakes_${user?.id}`, []);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const getTotalForDate = (date) => {
    if (!date) return 0;

    return intakes
      .filter(intake => isSameDay(parseISO(intake.date), date))
      .reduce((sum, intake) => sum + intake.quantity, 0);
  };

  const startTotal = getTotalForDate(startDate);
  const endTotal = getTotalForDate(endDate);

  
  const difference = endTotal - startTotal;
  const isSameSelected = startDate && endDate && isSameDay(startDate, endDate);

  return (
    <div className="row justify-content-center">
      <div className="col-md-10">
        <div className="card p-4">
          <h3> Compare Water Intake Between Dates</h3>
          
          <div className="row g-4 mb-4">
            <div className="col-md-5">
              <label className="form-label fw-bold">Start Date:</label>
              <DatePicker 
                selected={startDate} 
                onChange={setStartDate}
                className="form-control"
                dateFormat="yyyy-MM-dd"
                placeholderText="Pick start date"
              />
              <div className="mt-2">
                <span className="badge bg-success fs-6">{startTotal} ml</span>
              </div>
            </div>
            
            <div className="col-md-2 d-flex align-items-center justify-content-center">
              <h4 className="text-primary">VS</h4>
            </div>
            
            <div className="col-md-5">
              <label className="form-label fw-bold">End Date:</label>
              <DatePicker 
                selected={endDate} 
                onChange={setEndDate}
                className="form-control"
                dateFormat="yyyy-MM-dd"
                placeholderText="Pick end date"
              />
              <div className="mt-2">
                <span className="badge bg-info fs-6">{endTotal} ml</span>
              </div>
            </div>
          </div>

          {startDate && endDate && startDate > endDate && (
            <p className="text-danger"> Start date must be before end date</p>
          )}

          {startDate && endDate && startDate < endDate && (
            <div className="alert alert-success shadow-sm">
              <h4 className="mb-3"> Results</h4>
              <div className="row text-center">
                <div className="col-md-4">
                  <h5>{format(startDate, 'MMM dd')}</h5>
                  <span className="badge bg-success fs-5">{startTotal} ml</span>
                </div>
                <div className="col-md-4">
                  <h5 className="text-primary">Difference</h5>
                  <span className={`badge fs-5 ${difference > 0 ? 'bg-success' : difference < 0 ? 'bg-warning' : 'bg-secondary'}`}>
                    {difference > 0 ? `+${difference}` : difference} ml
                  </span>
                </div>
                <div className="col-md-4">
                  <h5>{format(endDate, 'MMM dd')}</h5>
                  <span className="badge bg-info fs-5">{endTotal} ml</span>
                </div>
              </div>

              <hr />

              <p className="mb-0">
                {difference > 0 && ' Better hydration on end date!'}
                {difference < 0 && ' Less hydration on end date'}
                {difference === 0 && ' Same hydration both days!'}
              </p>
            </div>
          )}

          {isSameSelected && (
  <div className="alert alert-warning text-center">
    You have selected the same date. Please choose different dates.
  </div>
)}

          {intakes.length === 0 && (
            <div className="text-center py-5">
              <h5>No data yet. <Link to="/add">Add some intakes first!</Link></h5>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DateCompare;