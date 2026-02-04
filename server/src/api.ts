import {Router} from 'express';
import db from './db';
import {DeviceInfo, Problem} from 'shared/data';
import mac from "./shared/mac";
import wol from './wol';


const api = Router();

api.get('/devices', (req, res) => {
    res.status(200).json(db.devices.list());
});

api.get('/devices/:id', (req,res) => {
    res.status(200).json(db.devices.get(req.params.id));
});

api.post('/devices', (req, res) => {
    if('mac' in req.body) {
        try {
            req.body.mac = mac(req.body.mac);
            db.devices.create(req.body as DeviceInfo);
            res.status(201).json({mac: req.body.mac, name: req.body.name, description: req.body.description});
        }
        catch(e) {
            res.status(400).json({
                instance: req.url,
                title: 'Invalid Request',
                detail: (e as Error).message
            } as Problem);
        }
    }
    else
        res.status(400).json({
            instance: req.url,
            title: 'Invalid Request',
            detail: 'No \'mac\' field in your request.'
        } as Problem);
});

api.put('/devices/:id', (req, res) => {
    db.devices.update(mac(req.params.id), req.body as DeviceInfo);
    res.status(200).json({mac: req.body.mac, name: req.body.name, description: req.body.description});
});

api.delete('/devices/:id', (req, res) => {
    try {
        req.params.id = mac(req.params.id);
    }
    catch(e) {
        res.status(400).json({
            instance: req.url,
            title: 'Invalid Request',
            detail: (e as Error).message
        } as Problem);
        return;
    }

    if(db.devices.remove(req.params.id) > 0){
        res.status(204).end();
    }
    else {
        res.status(400).json({
            instance: req.url,
            title: 'Failed to delete',
            detail: `No such device with mac address '${req.params.id}' exists.`
        } as Problem);
    }
});

api.post('/wake', async (req, res) => {
    const mac = String(req.body.mac);
    if(db.devices.has(mac)) {
        try {
            await wol(mac);
            res.status(204).end();
        }
        catch(e) {
            res.status(400).json({
                instance: req.url,
                title: 'Failed to power on your PC',
                detail: (e as Error).message
            } as Problem);
        }
    }
    else {
        res.status(400).json({
            instance: req.url,
            title: 'Device Not Found',
            detail: `No such device with mac address '${mac}' exists.`
        } as Problem);
    }
});

export default api;