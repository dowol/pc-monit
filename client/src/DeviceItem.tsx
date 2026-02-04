import {Alert, Button, Snackbar, Typography, styled, Chip, Icon, IconButton} from "@mui/material";
import {Paper} from '@mui/material';

import {LaptopWindows, PowerSettingsNew} from '@mui/icons-material';

import {type DeviceInfo} from 'shared/data';
import {useCallback, useState, type ReactNode, Activity, useMemo} from "react";

const ListItem = styled('li')`
    width: calc(100% - 2rem);
    // max-width: 360px;
    min-height: 100px;
    height: 100%;
    list-style: none;
    margin: 0 auto;

    @media (min-width: 576px) {
        max-width: 540px;
    }

    @media (min-width: 768px) {
        margin: 0;
        max-width: 720px;
    }

    @media (min-width: 960px) {
        max-width: 400px;
    }

    @media (min-width: 1600px) {
        max-width: 480px;
    }

    > * {
        width: calc(100% - 2rem);
        height: calc(100% - 1.5rem);
        padding: .75rem 1rem;

        display: flex;
        flex-flow: column nowrap;
        justify-content: center;
        gap: .375rem;
    }
`;

const ToastAlert = styled(Alert)`
    position: fixed;
    bottom: 1rem;
    left: 0;
    margin: .5rem;

    @media (min-width: 576px) {
        margin: 1rem;
    }

`;

const MacAddressLabel = styled('span')`
    display: inline-block;
    background-color: whitesmoke;
    border-radius: .25rem;
    border: 1px solid lightgray;
    padding: 0 .125rem;
    font-size: .875rem;
    width: fit-content;
    font-family: 'Roboto Mono', monospace;
`;

const ItemLabel = styled('h5')`
    margin: 0;
    font-size: 1.25rem;

    display: flex;
    flex-flow: row wrap;
    align-items: baseline;
    justify-content: space-between;

    flex-grow: 1;
`;

const ItemHeader = styled('div')`
    text-transform: uppercase;
    margin: 0;
    border-bottom: 1px solid lightgray;
    padding: 0 .75rem;

    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    justify-content: flex-start;
    gap: .5rem;

    @media (min-width: 960px) {
        gap: .5rem;
    }
`;

const ItemDescription = styled('p')`
    text-align: center;
    margin: 0;
    font-style: italic;
`;

const ItemFooter = styled('div')`
    display: flex;
    flex-flow: row wrap;
    align-items: center;
    justify-content: space-between;
    padding: 0 .75rem;

    flex-grow: 1;
`;

interface DeviceSummaryProps extends DeviceInfo {
}

export default function DeviceItem(props: DeviceSummaryProps) {
    let [wakeResult, setWakeResult] = useState<'pending' | 'success' | 'error'>('pending');
    let [showToast, setShowToast] = useState(false);

    const label = useMemo(() => props.name || props.mac, [props.name, props.mac]);

    const {mac} = props;

    const onToastClose = useCallback(() => {
        setShowToast(false);
        setWakeResult('pending');
    }, []);

    const onPowerOn = useCallback(async () => {
        const res = await fetch('/api/wake', {
            method: 'POST',
            signal: AbortSignal.timeout(10000),
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({mac})
        });

        setWakeResult(res.ok ? 'success' : 'error');
        setShowToast(true);

        let timeout = setTimeout(onToastClose, 3000);

        return () => clearTimeout(timeout);
    }, []);


    return (
        <ListItem>
            <Paper id={'device-' + props.mac.replace(/[:-]/g, '')}
                   elevation={2}>

                <ItemHeader>
                    <LaptopWindows/>
                    <ItemLabel>
                        {label}
                        {props.name && <MacAddressLabel>{mac}</MacAddressLabel>}
                    </ItemLabel>
                </ItemHeader>

                <ItemFooter>
                    {props.description && <ItemDescription>{props.description}</ItemDescription>}
                    <Button onClick={onPowerOn} variant={'contained'} startIcon={<PowerSettingsNew/>} size={'small'}>
                        Power On
                    </Button>
                </ItemFooter>

            </Paper>
            <Snackbar open={showToast} anchorOrigin={{vertical: 'bottom', horizontal: 'center'}}>
                <ToastAlert severity={wakeResult as 'success' | 'error'} variant={'standard'}>
                    {(() => {
                        switch (wakeResult) {
                            case 'success':
                                return <>Successfully sent a Power on signal to the PC <strong>{label}</strong></>
                            case 'error':
                                return <>Failed to power on the PC <strong>{label}</strong></>
                        }
                    })()}
                </ToastAlert>
            </Snackbar>
        </ListItem>
    )
}