import { useState } from "react";
import './ColorPicker.css';
function ColorPicker() {

    const [backGroundColor, setBackgroundColor] = useState('#ffffff');

    const colors = ["#EF4444", "#F97316", "#EAB308", "#22C55E", "#14B8A6", "#3B82F6", "#6366F1", "#8B5CF6", "#EC4899", "#6B7280"];

    const handleColorChange = (color)=> {

        setBackgroundColor(color);
    }
    return (
        <div className="container" style={{backgroundColor : backGroundColor}}>
            <h1> Color picker</h1>
            <div className="each-color">
                {
                    colors.map((color, index) => (
                        <div key={index} className='color-style' style={{ backgroundColor: color }} onClick={() => {handleColorChange(color)}}>

                        </div>
                    ))
                }
            </div>

            <div>
                <input type="color" onChange={(e)=> {handleColorChange(e.target.value)}}/>
            </div>
        </div>
    );
}
export default ColorPicker;