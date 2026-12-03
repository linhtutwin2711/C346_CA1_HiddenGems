import React,{useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View, ScrollView, Alert, Image} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import InputBox from './components/InputBox.js';

const Edit = ({navigation, route}) => {
    let mydata = JSON.parse(route.params.datastring);

    // Find which section this place is in (using the type passed from Home)
    let oldnum = 0;
    for (let i = 0; i < mydata.length; i++) {
        if (mydata[i].title==route.params.type) {
            oldnum = i;
        }
    }
    let place = mydata[oldnum].data[route.params.index];

    let startRating = place.rating;
    if (startRating==0) {
        startRating = 1;
    }

    const [name, setName] = useState(place.name);
    const [area, setArea] = useState(place.area);
    const [category, setCategory] = useState(route.params.type);
    const [price, setPrice] = useState(place.price);
    const [status, setStatus] = useState(place.status);
    const [rating, setRating] = useState(startRating);

    let startImage = place.image;
    if (startImage == undefined) {
        startImage = "";
    }
    const [image, setImage] = useState(startImage);

    // Save the data to device memory
    const setData = async(value) => {
        AsyncStorage.setItem("hiddengemsdata", value);
        navigation.navigate("Home");
    };

    // Show a preview of the photo if there is an image link
    let preview = null;
    if (image != "") {
        preview = <Image source={{uri: image}} style={styles.preview} />;
    }

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Edit Gem</Text>

            <InputBox label="Place Name:" value={name} onChangeText={(text)=>setName(text)}/>
            <InputBox label="Area:" value={area} onChangeText={(text)=>setArea(text)}/>
            <InputBox label="Image Link (optional):" value={image} onChangeText={(text)=>setImage(text)}/>
            {preview}

            <Text style={styles.label}>Category:</Text>
            <View style={styles.pickerBox}>
                <Picker selectedValue={category} onValueChange={(value)=>setCategory(value)}>
                    <Picker.Item label='Cafes' value='Cafes'/>
                    <Picker.Item label='Food' value='Food'/>
                    <Picker.Item label='Attractions' value='Attractions'/>
                    <Picker.Item label='Shops' value='Shops'/>
                </Picker>
            </View>

            <Text style={styles.label}>Price Range:</Text>
            <View style={styles.pickerBox}>
                <Picker selectedValue={price} onValueChange={(value)=>setPrice(value)}>
                    <Picker.Item label='$ (Cheap)' value='$'/>
                    <Picker.Item label='$$ (Moderate)' value='$$'/>
                    <Picker.Item label='$$$ (Expensive)' value='$$$'/>
                </Picker>
            </View>

            <Text style={styles.label}>Status:</Text>
            <View style={styles.pickerBox}>
                <Picker selectedValue={status} onValueChange={(value)=>setStatus(value)}>
                    <Picker.Item label='Want to Visit' value='Want to Visit'/>
                    <Picker.Item label='Visited' value='Visited'/>
                </Picker>
            </View>

            <Text style={styles.label}>Rating (only counted if Visited):</Text>
            <View style={styles.pickerBox}>
                <Picker selectedValue={rating} onValueChange={(value)=>setRating(value)}>
                    <Picker.Item label='★' value={1}/>
                    <Picker.Item label='★★' value={2}/>
                    <Picker.Item label='★★★' value={3}/>
                    <Picker.Item label='★★★★' value={4}/>
                    <Picker.Item label='★★★★★' value={5}/>
                </Picker>
            </View>

            <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.saveButton}
                onPress={()=>{
                    if (name=="" || area=="") {
                        Alert.alert("Missing info", "Please fill in the place name and area.");
                    }
                    else {
                        let finalRating = rating;
                        if (status!="Visited") {
                            finalRating = 0;
                        }
                        let item = {name:name, area:area, price:price, rating:finalRating, status:status, image:image};

                        // Find which section the chosen category is in
                        let newnum = 0;
                        for (let i = 0; i < mydata.length; i++) {
                            if (mydata[i].title==category) {
                                newnum = i;
                            }
                        }

                        if (newnum==oldnum) {
                            // Same category: just replace the item
                            mydata[oldnum].data[route.params.index] = item;
                        }
                        else {
                            // Category changed: remove from old section, add to new section
                            mydata[oldnum].data.splice(route.params.index, 1);
                            mydata[newnum].data.push(item);
                        }

                        let stringdata = JSON.stringify(mydata);
                        setData(stringdata);
                    }
                }}
                >
                    <Text style={styles.saveText}>Save</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.deleteButton}
                onPress={()=>{
                    Alert.alert("Are you sure?", "Remove " + place.name + " from your list?",
                        [{text:'Yes', onPress:()=>{
                            mydata[oldnum].data.splice(route.params.index, 1);
                            let stringdata = JSON.stringify(mydata);
                            setData(stringdata);
                        }},
                        {text:'No'}]);
                }}
                >
                    <Text style={styles.deleteText}>Delete</Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.backButton} onPress={()=>navigation.navigate("Home")}>
                <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0A0A',
        paddingTop: 50,
        paddingHorizontal: 20,
    },
    title: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    label: {
        color: '#AAAAAA',
        fontSize: 14,
        marginBottom: 6,
    },
    preview: {
        width: '100%',
        height: 180,
        borderRadius: 10,
        marginBottom: 15,
        backgroundColor: '#333333',
    },
    pickerBox: {
        backgroundColor: '#F2F2F2',
        borderRadius: 10,
        marginBottom: 15,
    },
    buttonRow: {
        flexDirection: 'row',
        marginTop: 10,
    },
    saveButton: {
        flex: 1,
        backgroundColor: '#D4FF3A',
        borderRadius: 25,
        padding: 14,
        alignItems: 'center',
        marginRight: 5,
    },
    saveText: {
        color: '#000000',
        fontSize: 16,
        fontWeight: 'bold',
    },
    deleteButton: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#FF5A5A',
        borderRadius: 25,
        padding: 14,
        alignItems: 'center',
        marginLeft: 5,
    },
    deleteText: {
        color: '#FF5A5A',
        fontSize: 16,
        fontWeight: 'bold',
    },
    backButton: {
        borderWidth: 1,
        borderColor: '#777777',
        borderRadius: 25,
        padding: 14,
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 60,
    },
    backText: {
        color: '#FFFFFF',
        fontSize: 16,
    },
});

export default Edit;
