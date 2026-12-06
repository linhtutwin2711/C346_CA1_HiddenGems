import React,{useState} from 'react';
import {StyleSheet, Text, View, ScrollView, Button, Alert, Image} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import InputBox from './components/InputBox.js';

const Edit = ({navigation, route}) => {
    let mydata = JSON.parse(route.params.datastring);

    // Find which section this place is in
    let indexnum = 0;
    if (route.params.type=="Food") {
        indexnum = 1;
    }
    else if (route.params.type=="Attractions") {
        indexnum = 2;
    }
    else if (route.params.type=="Shops") {
        indexnum = 3;
    }

    let myindex = route.params.index;
    let place = mydata[indexnum].data[myindex];

    const [name, setName] = useState(place.name);
    const [area, setArea] = useState(place.area);
    const [image, setImage] = useState(place.image);
    const [price, setPrice] = useState(place.price);
    const [status, setStatus] = useState(place.status);
    const [rating, setRating] = useState(place.rating);

    // Save the data to device memory
    const setData = async(value) => {
        AsyncStorage.setItem("gemsdata", value);
        navigation.navigate("Home");
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Edit Gem</Text>

            <Image source={{uri: image}} style={styles.photo} />

            <InputBox label="Place Name:" value={name} onChangeText={(text)=>setName(text)}/>
            <InputBox label="Area:" value={area} onChangeText={(text)=>setArea(text)}/>
            <InputBox label="Image Link:" value={image} onChangeText={(text)=>setImage(text)}/>

            <Text style={styles.label}>Price Range (now: {price}):</Text>
            <View style={styles.pickerBox}>
                <Picker onValueChange={(value)=>{
                    if (value!="") {
                        setPrice(value);
                    }
                }}>
                    <Picker.Item label='-- Tap to change --' value=''/>
                    <Picker.Item label='$ (Cheap)' value='$'/>
                    <Picker.Item label='$$ (Moderate)' value='$$'/>
                    <Picker.Item label='$$$ (Expensive)' value='$$$'/>
                </Picker>
            </View>

            <Text style={styles.label}>Status (now: {status}):</Text>
            <View style={styles.pickerBox}>
                <Picker onValueChange={(value)=>{
                    if (value!="") {
                        setStatus(value);
                    }
                }}>
                    <Picker.Item label='-- Tap to change --' value=''/>
                    <Picker.Item label='Want to Visit' value='Want to Visit'/>
                    <Picker.Item label='Visited' value='Visited'/>
                </Picker>
            </View>

            <Text style={styles.label}>Rating (now: {rating}/5, only counted if Visited):</Text>
            <View style={styles.pickerBox}>
                <Picker onValueChange={(value)=>{
                    if (value!="") {
                        setRating(value);
                    }
                }}>
                    <Picker.Item label='-- Tap to change --' value=''/>
                    <Picker.Item label='1 star' value={1}/>
                    <Picker.Item label='2 stars' value={2}/>
                    <Picker.Item label='3 stars' value={3}/>
                    <Picker.Item label='4 stars' value={4}/>
                    <Picker.Item label='5 stars' value={5}/>
                </Picker>
            </View>

            <View style={styles.buttonRow}>
                <View style={styles.button}>
                    <Button title="Save" color="#2A9D8F"
                    onPress={()=>{
                        if (name=="" || area=="" || image=="") {
                            Alert.alert("Missing info", "Please fill in the place name, area and image link.");
                        }
                        else if (status=="Visited" && rating==0) {
                            Alert.alert("Missing rating", "Please choose a rating for the place you visited.");
                        }
                        else {
                            let finalRating = rating;
                            if (status!="Visited") {
                                finalRating = 0;
                            }
                            mydata[indexnum].data[myindex].name = name;
                            mydata[indexnum].data[myindex].area = area;
                            mydata[indexnum].data[myindex].image = image;
                            mydata[indexnum].data[myindex].price = price;
                            mydata[indexnum].data[myindex].status = status;
                            mydata[indexnum].data[myindex].rating = finalRating;

                            let stringdata = JSON.stringify(mydata);
                            setData(stringdata);
                        }
                    }}
                    />
                </View>
                <View style={styles.button}>
                    <Button title="Delete" color="#E76F51"
                    onPress={()=>{
                        Alert.alert("Are you sure?", "Remove " + place.name + " from your list?",
                            [{text:'Yes', onPress:()=>{
                                mydata[indexnum].data.splice(myindex, 1);
                                let stringdata = JSON.stringify(mydata);
                                setData(stringdata);
                            }},
                            {text:'No'}]);
                    }}
                    />
                </View>
            </View>

            <View style={styles.backButton}>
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
        marginBottom: 15,
    },
    photo: {
        width: '100%',
        height: 200,
        borderRadius: 16,
        backgroundColor: '#E8E2D9',
        marginBottom: 15,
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
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 10,
    },
    button: {
        flex: 1,
        margin: 5,
    },
    backButton: {
        marginTop: 10,
        marginBottom: 60,
    },
});

export default Edit;
