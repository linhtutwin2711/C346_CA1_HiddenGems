import React,{useState} from 'react';
import {StyleSheet, Text, View, ScrollView, Button, Alert} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import InputBox from './components/InputBox.js';

const Add = ({navigation, route}) => {
    const [name, setName] = useState("");
    const [area, setArea] = useState("");
    const [image, setImage] = useState("");
    const [category, setCategory] = useState("Cafes");
    const [price, setPrice] = useState("$");
    const [status, setStatus] = useState("Want to Visit");
    const [rating, setRating] = useState(1);

    // Save the data to device memory
    const setData = async(value) => {
        AsyncStorage.setItem("gemsdata", value);
        navigation.navigate("Home");
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Add a Gem</Text>

            <InputBox label="Place Name:" value={name} onChangeText={(text)=>setName(text)}/>
            <InputBox label="Area:" value={area} onChangeText={(text)=>setArea(text)}/>
            <InputBox label="Image Link:" value={image} onChangeText={(text)=>setImage(text)}/>

            <Text style={styles.label}>Category:</Text>
            <View style={styles.pickerBox}>
                <Picker onValueChange={(value)=>setCategory(value)}>
                    <Picker.Item label='Cafes' value='Cafes'/>
                    <Picker.Item label='Food' value='Food'/>
                    <Picker.Item label='Attractions' value='Attractions'/>
                    <Picker.Item label='Shops' value='Shops'/>
                </Picker>
            </View>

            <Text style={styles.label}>Price Range:</Text>
            <View style={styles.pickerBox}>
                <Picker onValueChange={(value)=>setPrice(value)}>
                    <Picker.Item label='$ (Cheap)' value='$'/>
                    <Picker.Item label='$$ (Moderate)' value='$$'/>
                    <Picker.Item label='$$$ (Expensive)' value='$$$'/>
                </Picker>
            </View>

            <Text style={styles.label}>Status:</Text>
            <View style={styles.pickerBox}>
                <Picker onValueChange={(value)=>setStatus(value)}>
                    <Picker.Item label='Want to Visit' value='Want to Visit'/>
                    <Picker.Item label='Visited' value='Visited'/>
                </Picker>
            </View>

            <Text style={styles.label}>Rating (only counted if Visited):</Text>
            <View style={styles.pickerBox}>
                <Picker onValueChange={(value)=>setRating(value)}>
                    <Picker.Item label='1 star' value={1}/>
                    <Picker.Item label='2 stars' value={2}/>
                    <Picker.Item label='3 stars' value={3}/>
                    <Picker.Item label='4 stars' value={4}/>
                    <Picker.Item label='5 stars' value={5}/>
                </Picker>
            </View>

            <View style={styles.button}>
                <Button title="Save Gem" color="#2A9D8F"
                onPress={()=>{
                    if (name=="" || area=="" || image=="") {
                        Alert.alert("Missing info", "Please fill in the place name, area and image link.");
                    }
                    else {
                        let mydata = JSON.parse(route.params.datastring);

                        let finalRating = rating;
                        if (status!="Visited") {
                            finalRating = 0;
                        }
                        let item = {name:name, area:area, price:price, rating:finalRating, status:status, image:image};

                        // Find which section to add the item to
                        let indexnum = 0;
                        if (category=="Food") {
                            indexnum = 1;
                        }
                        else if (category=="Attractions") {
                            indexnum = 2;
                        }
                        else if (category=="Shops") {
                            indexnum = 3;
                        }

                        mydata[indexnum].data.push(item);
                        let stringdata = JSON.stringify(mydata);
                        setData(stringdata);
                    }
                }}
                />
            </View>

            <View style={styles.button}>
                <Button title="Back" color="#8A8A8A" onPress={()=>navigation.navigate("Home")}/>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F3EE',
        paddingTop: 50,
        paddingHorizontal: 20,
    },
    title: {
        color: '#1F3A3D',
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },
    label: {
        color: '#5C5C5C',
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 6,
    },
    pickerBox: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E0D9CF',
        borderRadius: 10,
        marginBottom: 15,
    },
    button: {
        marginTop: 10,
        marginBottom: 10,
    },
});

export default Add;
