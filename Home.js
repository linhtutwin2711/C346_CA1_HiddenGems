import React,{useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View, SectionList, Button, Alert, Image} from 'react-native';
import {datasource} from './Data.js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F3EE',
        paddingTop: 50,
        paddingHorizontal: 15,
    },
    subtitle: {
        color: '#2A9D8F',
        fontSize: 13,
        fontWeight: 'bold',
        letterSpacing: 3,
        textAlign: 'center',
    },
    title: {
        color: '#1F3A3D',
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 15,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 10,
    },
    headerText: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#1F3A3D',
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 20,
        marginTop: 15,
        marginBottom: 8,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 10,
        marginBottom: 10,
        elevation: 3,
    },
    photo: {
        width: 85,
        height: 85,
        borderRadius: 12,
        marginRight: 12,
        backgroundColor: '#E8E2D9',
    },
    cardText: {
        flex: 1,
    },
    placeName: {
        color: '#1F3A3D',
        fontSize: 17,
        fontWeight: 'bold',
    },
    placeInfo: {
        color: '#7A7A7A',
        fontSize: 14,
        marginTop: 3,
    },
    placeStatus: {
        color: '#2A9D8F',
        fontSize: 14,
        fontWeight: 'bold',
        marginTop: 5,
    },
});

const Home = ({navigation}) => {

    const [mydata, setMydata] = useState([]);

    // Get the data from device memory
    const getData = async() => {
        let datastr = await AsyncStorage.getItem("gemsdata");
        if(datastr!=null) {
            let jsondata = JSON.parse(datastr);
            setMydata(jsondata);
        }
        else {
            setMydata(datasource);
        }
    };

    getData();

    const renderItem = ({item, index, section}) => {
        return (
            <TouchableOpacity style={styles.card}
            onPress={()=>
                {
                    let datastr = JSON.stringify(mydata);
                    navigation.navigate("Edit",{datastring:datastr, index:index, type:section.title});
                }
            }
            >
                <Image source={{uri: item.image}} style={styles.photo} />
                <View style={styles.cardText}>
                    <Text style={styles.placeName}>{item.name}</Text>
                    <Text style={styles.placeInfo}>{item.area}  ·  {item.price}</Text>
                    <Text style={styles.placeStatus}>{item.status}  ·  Rating: {item.rating}/5</Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.subtitle}>MY SINGAPORE</Text>
            <Text style={styles.title}>Hidden Gems</Text>

            <View style={styles.buttonRow}>
                <Button title="Add Gem" color="#2A9D8F"
                onPress={()=>{
                    let datastr = JSON.stringify(mydata);
                    navigation.navigate("Add",{datastring:datastr});
                }}
                />
                <Button title="My Summary" color="#E76F51"
                onPress={()=>{
                    // Calculation: places visited and average rating
                    let total = 0;
                    let visited = 0;
                    let ratingTotal = 0;

                    for (let i = 0; i < mydata.length; i++) {
                        for (let j = 0; j < mydata[i].data.length; j++) {
                            total = total + 1;
                            if (mydata[i].data[j].status=="Visited") {
                                visited = visited + 1;
                                ratingTotal = ratingTotal + mydata[i].data[j].rating;
                            }
                        }
                    }

                    let percent = 0;
                    if (total > 0) {
                        percent = Math.round(visited / total * 100);
                    }

                    let average = "No visits yet";
                    if (visited > 0) {
                        average = (ratingTotal / visited).toFixed(1) + " / 5";
                    }

                    Alert.alert("My Summary",
                        "Total places: " + total +
                        "\nVisited: " + visited +
                        "\nWant to visit: " + (total - visited) +
                        "\nExplored: " + percent + "%" +
                        "\nAverage rating: " + average);
                }}
                />
            </View>

            <SectionList sections={mydata} renderItem={renderItem}
            renderSectionHeader={({section:{title,bgcolor}})=>(
                <Text style={[styles.headerText,{backgroundColor:bgcolor}]}>{title}</Text>
            )}/>
        </View>
    );
};

export default Home;
