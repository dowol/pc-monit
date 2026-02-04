import './App.css'
import DeviceItem from "./DeviceItem.tsx";
import {type DeviceInfo} from "shared/data";
import {Suspense, useCallback, useState} from "react";
import DeviceList from "./DeviceList.tsx";

function App() {
    let [data, setData] = useState<DeviceInfo[]>([]);

    const callback = useCallback(() => {
        fetch('/api/devices')
            .then(res => res.json())
            .then(devices => setData(devices));
    }, []);

    return (
        <main ref={callback}>
            <Suspense fallback={'Loading...'}>
                <DeviceList>
                    {data.map(device => <DeviceItem key={device.mac} {...device}/>)}
                </DeviceList>
            </Suspense>
        </main>
    )
}

export default App
