import React from 'react';
import { LightbulbOutlined } from '@ant-design/icons';

const WhatItDoes = () => (
    <div style={{ display: 'flex', alignItems: 'center', margin: '20px 0', padding: '10px', border: '1px solid #e0e0e0', borderRadius: '5px', backgroundColor: '#f9f9f9' }}>
        <LightbulbOutlined style={{ fontSize: '24px', color: '#f39c12', marginRight: '10px' }} />
        <div>
            <h2 style={{ margin: '0', fontSize: '20px' }}>What it does</h2>
            <ul style={{ margin: '5px 0', paddingLeft: '20px' }}>
                <li>Calculate your retirement corpus from monthly SIP investments</li>
                <li>Model how long your corpus sustains inflation-adjusted withdrawals</li>
                <li>Step-up SIP strategy aligned with salary growth</li>
                <li>5-scenario sensitivity analysis (8% to 16% returns)</li>
                <li>Real-time interactive sliders - change inputs, results update instantly</li>
            </ul>
        </div>
    </div>
);

export default WhatItDoes;

// in your App.js file
import React from 'react';
import WhatItDoes from './WhatItDoes'; // import the new component

function App() {
    return (
        <div className="App">
            <WhatItDoes /> {/* Add WhatItDoes component at the top */}
            {/* Other components like SIP/SWP tabs go here */}
        </div>
    );
}

export default App;