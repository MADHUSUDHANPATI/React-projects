import { useState } from 'react'
import './App.css'

function App() {

  const [formData, setFormData] = useState({
    text: '',
    checkbox: false,
    radio: ' ',
    select: ' '
  });

  const handleChange = (e) => {

  };
  return (
    <div className='form-container'>
      <h1> Form Table </h1>
      <form>
        
        {/* Text Input */}

        <div className='form-field'>
          <label> Text: 
          <input type='text' name='text' value={formData.text} onChange={handleChange} />
          </label>
        </div>
        

        {/* Check box */}
        <div className='form-field'>
          <label> Checkbox: 
          <input type='checkbox' name='checkbox' value={formData.checkbox} onChange={handleChange} />
          </label>
        </div>

        {/* Radio Button */}
        <div className='form-field'>
          <label>Radio: </label>
          <label>
          <input type='radio' name='radio' value='option1' checked={formData.radio === 'option1'} onChange={handleChange}/> 
          Option 1
          </label>

          <label>
          <input type='radio' name='radio' value='option2' checked={formData.radio === 'option2'} onChange={handleChange}/> 
          Option 2
          </label>
          
        </div>

        {/* Drop down */}
        <div className='form-field'>

          <label> Select: </label>
          <select name='select' value={formData.select} onChange={handleChange}>
            <option value=""> --Choose an option--</option>
            <option value="Option 1"> Option 1</option>
            <option value="Option 2"> Option 2</option>
          </select>
        </div>

        <div className='form-data'>

          <h2> Form data</h2>
          <p> <strong> Text:</strong> {formData.text || 'N/A'}</p>
          <p> <strong> Checkbox:</strong> {formData.checkbox ? 'checked' : 'unchecked'}</p>
          <p> <strong> Radio:</strong> {formData.radio || 'N/A'}</p>
          <p> <strong> Select:</strong> {formData.select || 'N/A'}</p>
        </div>


      </form>
    </div>
  )
}

export default App;
