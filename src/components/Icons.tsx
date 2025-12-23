import React from 'react'
import type { PropsWithChildren } from 'react'
import { Text } from 'react-native';

// import Icon from 'react-native-vector-icons/Fontawesome'

type IconProps = PropsWithChildren<{
    name: string;
}>

const Icons = ({ name }: IconProps) => {
    switch (name) {
        case 'circle':
            // return <Icon name="circle-thin" size={38} color="#F7CD2E" />
            return <Text style={{fontSize:38, color: '#F7CD2E'}}>O</Text>
            break;
        case 'cross':
            // return <Icon name="times" size={38} color="#38CC77" />
            return <Text style={{fontSize:38, color: '#38CC77'}}>X</Text>
            break;

        default:
            // return <Icon name="pencil" size={38} color="#0D0D0D" />
            return <Text style={{fontSize:38, color: '#0D0D0D'}}>_</Text>

    }
}

export default Icons
