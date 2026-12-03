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
        color: '#AAAAAA',
        fontSize: 14,
        marginBottom: 6,
    },
    input: {
        backgroundColor: '#F2F2F2',
        borderRadius: 10,
        padding: 10,
        fontSize: 16,
        marginBottom: 15,
    },
});

export default InputBox;
