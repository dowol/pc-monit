import type {PropsWithChildren} from "react";

import {styled} from '@mui/material';

const ListContainer = styled('article')`
    display: flex;
    flex-flow: row wrap;
    justify-content: center;
    gap: 1rem;
`;

const List = styled('ul')`
    display: flex;
    flex-flow: column nowrap;
    align-items: center;
    justify-content: center;
    padding-left: 0;
    width: 100%;
    
    @media(min-width: 768px) {
        flex-flow: row wrap;
    }
`;

interface DeviceListProps extends PropsWithChildren {

}


export default function DeviceList(props: DeviceListProps) {


    return (
        <ListContainer>
            <List>
                {props.children}
            </List>
        </ListContainer>
    );
}