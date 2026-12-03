import React,{useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View, ScrollView, Alert, Image} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import InputBox from './components/InputBox.js';

const Add = ({navigation, route}) => {
    const [name, setName] = useState("");
    const [area, setArea] = useState("");
    const [category, setCategory] = useState("Cafes");
    const [price, setPrice] = useState("$");
    const [status, setStatus] = useState("Want to Visit");
    const [rating, setRating] = useState(1);
    const [image, setImage] = useState("");

    // Save the data to device memory
    const setData = async(value) => {
        AsyncStorage.setItem("hiddengemsdata", value);
        navigation.navigate("Home");
    };

    // Show a preview of the photo once an image link is typed in
    let preview = null;
    if (image != "") {
        preview = <Image source={{uri: image}} style={styles.preview} />;
    }

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Add a Gem</Text>

            <InputBox label="Place Name:" value={name} onChangeText={(text)=>setName(text)}/>
            <InputBox label="Area:" value={area} onChangeText={(text)=>setArea(text)}/>
            <InputBox label="Image Link (optional):" value={image} onChangeText={(text)=>setImage(text)}/>
            {preview}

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
                    <Picker.Item label='★' value={1}/>
                    <Picker.Item label='★★' value={2}/>
                    <Picker.Item label='★★★' value={3}/>
                    <Picker.Item label='★★★★' value={4}/>
                    <Picker.Item label='★★★★★' value={5}/>
                </Picker>
            </View>

            <TouchableOpacity style={styles.saveButton}
            onPress={()=>{
                if (name=="" || area=="") {
                    Alert.alert("Missing info", "Please fill in the place name and area.");
                }
                else {
                    let mydata = JSON.parse(route.params.datastring);

                    let finalRating = rating;
                    if (status!="Visited") {
                        finalRating = 0;
                    }
                    let item = {name:name, area:area, price:price, rating:finalRating, status:status, image:image};

                    // Find which section the chosen category is in
                    let indexnum = 0;
                    for (let i = 0; i < mydata.length; i++) {
                        if (mydata[i].title==category) {
                            indexnum = i;
                        }
                    }

                    mydata[indexnum].data.push(item);
                    let stringdata = JSON.stringify(mydata);
                    setData(stringdata);
                }
            }}
            >
                <Text style={styles.saveText}>Save Gem</Text>
            </TouchableOpacity>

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
    saveButton: {
        backgroundColor: '#D4FF3A',
        borderRadius: 25,
        padding: 14,
        alignItems: 'center',
        marginTop: 10,
    },
    saveText: {
        color: '#000000',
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

export default Add;
