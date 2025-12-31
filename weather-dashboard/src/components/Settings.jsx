import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const Settings = () => {
    const { unit, setUnit, refreshTime, setRefreshTime } = useContext(AppContext);

    return (
        <div className="settings">
            <h3>⚙️ Settings</h3>

            <div className="setting-group">
                <label>Temperature Unit</label>
                <div className="button-group">
                    <button
                        className={`setting-btn ${unit === 'K' ? 'active' : ''}`}
                        onClick={() => setUnit('K')}
                    >
                        K
                    </button>
                    <button
                        className={`setting-btn ${unit === 'C' ? 'active' : ''}`}
                        onClick={() => setUnit('C')}
                    >
                        °C
                    </button>
                    <button
                        className={`setting-btn ${unit === 'F' ? 'active' : ''}`}
                        onClick={() => setUnit('F')}
                    >
                        °F
                    </button>
                </div>
            </div>

            <div className="setting-group">
                <label>Auto Refresh</label>
                <div className="button-group">
                    <button
                        className={`setting-btn ${!refreshTime ? 'active' : ''}`}
                        onClick={() => setRefreshTime(null)}
                    >
                        Off
                    </button>
                    <button
                        className={`setting-btn ${refreshTime === 5 ? 'active' : ''}`}
                        onClick={() => setRefreshTime(5)}
                    >
                        5s
                    </button>
                    <button
                        className={`setting-btn ${refreshTime === 10 ? 'active' : ''}`}
                        onClick={() => setRefreshTime(10)}
                    >
                        10s
                    </button>
                    <button
                        className={`setting-btn ${refreshTime === 30 ? 'active' : ''}`}
                        onClick={() => setRefreshTime(30)}
                    >
                        30s
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Settings;
