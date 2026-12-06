import React from 'react';
import {View, Text, TextInput, StyleSheet} from 'react-native';

// Re-usable custom component: a label + a text input box
const InputBox = ({label, value, onChangeText}) => {
    return (
        <View>
            <Text style={styles.label}>{label}</Text>
            <TextInput style={styles.input} value={value} onChangeText={onChangeText} />
        </View>
    );
};

const styles = StyleSheet.create({
    label: {
        color: '#5C5C5C',
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 6,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E0D9CF',
        color: '#1F3A3D',
        borderRadius: 10,
        padding: 10,
        fontSize: 16,
        marginBottom: 15,
    },
});

export default InputBox;
