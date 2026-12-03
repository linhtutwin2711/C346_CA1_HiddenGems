import React,{useState} from 'react';
import {StatusBar, StyleSheet, Text, TouchableOpacity, View, SectionList, Alert, Image} from 'react-native';
import {datasource} from './Data.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0A0A',
        paddingTop: 50,
        paddingHorizontal: 15,
    },
    subtitle: {
        color: '#D4FF3A',
        fontSize: 12,
        letterSpacing: 3,
    },
    title: {
        color: '#FFFFFF',
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    buttonRow: {
        flexDirection: 'row',
        marginBottom: 10,
    },
    addButton: {
        flex: 1,
        backgroundColor: '#D4FF3A',
        borderRadius: 25,
        padding: 12,
        alignItems: 'center',
        marginRight: 5,
    },
    addText: {
        color: '#000000',
        fontWeight: 'bold',
        fontSize: 15,
    },
    summaryButton: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#D4FF3A',
        borderRadius: 25,
        padding: 12,
        alignItems: 'center',
        marginLeft: 5,
    },
    summaryText: {
        color: '#D4FF3A',
        fontWeight: 'bold',
        fontSize: 15,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 10,
        padding: 8,
        marginTop: 15,
        marginBottom: 8,
    },
    headerText: {
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 10,
        color: '#000000',
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1A1A1A',
        borderRadius: 15,
        padding: 12,
        marginBottom: 8,
    },
    photo: {
        width: 70,
        height: 70,
        borderRadius: 10,
        marginRight: 12,
        backgroundColor: '#333333',
    },
    noPhoto: {
        width: 70,
        height: 70,
        borderRadius: 10,
        marginRight: 12,
        backgroundColor: '#2A2A2A',
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardLeft: {
        flex: 1,
    },
    placeName: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: 'bold',
    },
    placeInfo: {
        color: '#AAAAAA',
        fontSize: 13,
        marginTop: 3,
    },
    stars: {
        color: '#D4FF3A',
        fontSize: 14,
        marginTop: 3,
    },
    badgeVisited: {
        backgroundColor: '#D4FF3A',
        borderRadius: 10,
        paddingVertical: 4,
        paddingHorizontal: 8,
    },
    badgeWant: {
        borderWidth: 1,
        borderColor: '#777777',
        borderRadius: 10,
        paddingVertical: 4,
        paddingHorizontal: 8,
    },
    badgeTextVisited: {
        color: '#000000',
        fontSize: 12,
        fontWeight: 'bold',
    },
    badgeTextWant: {
        color: '#AAAAAA',
        fontSize: 12,
    },
});

const Home = ({navigation}) => {

    const [mydata, setMydata] = useState([]);

    // Load the data from device memory
    const getData = async() => {
        let datastr = await AsyncStorage.getItem("hiddengemsdata");
        if(datastr!=null) {
            let jsondata = JSON.parse(datastr);
            setMydata(jsondata);
        }
        else {
            setMydata(datasource);
        }
    };

    getData();

    // Summary: places visited and average rating
    const showSummary = () => {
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

        let message = "You have no places yet. Add some gems first!";
        if (total > 0) {
            let percent = Math.round(visited / total * 100);
            let average = "No visits yet";
            if (visited > 0) {
                average = (ratingTotal / visited).toFixed(1) + " / 5";
            }
            message = "Total places: " + total +
                "\nVisited: " + visited +
                "\nWant to visit: " + (total - visited) +
                "\nExplored: " + percent + "%" +
                "\nAverage rating: " + average;
        }
        Alert.alert("My Hidden Gems Summary", message);
    };

    const renderItem = ({item, index, section}) => {
        let stars = "";
        for (let i = 0; i < item.rating; i++) {
            stars = stars + "★";
        }

        let badgeStyle = styles.badgeWant;
        let badgeTextStyle = styles.badgeTextWant;
        if (item.status=="Visited") {
            badgeStyle = styles.badgeVisited;
            badgeTextStyle = styles.badgeTextVisited;
        }

        // Show the photo if there is an image link, otherwise show an image icon
        let photo = (
            <View style={styles.noPhoto}>
                <FontAwesome6 name="image" size={26} color="#555555" />
            </View>
        );
        if (item.image != undefined && item.image != "") {
            photo = <Image source={{uri: item.image}} style={styles.photo} />;
        }

        return (
            <TouchableOpacity style={styles.card}
            onPress={()=>
                {
                    let datastr = JSON.stringify(mydata);
                    navigation.navigate("Edit",{datastring:datastr, index:index, type:section.title});
                }
            }
            >
                {photo}
                <View style={styles.cardLeft}>
                    <Text style={styles.placeName}>{item.name}</Text>
                    <Text style={styles.placeInfo}>{item.area}  ·  {item.price}</Text>
                    <Text style={styles.stars}>{stars}</Text>
                </View>
                <View style={badgeStyle}>
                    <Text style={badgeTextStyle}>{item.status}</Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content"/>
            <Text style={styles.subtitle}>MY SINGAPORE</Text>
            <Text style={styles.title}>Hidden Gems</Text>

            <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.addButton}
                onPress={()=>{
                    let datastr = JSON.stringify(mydata);
                    navigation.navigate("Add",{datastring:datastr});
                }}
                >
                    <Text style={styles.addText}>+ Add Gem</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.summaryButton} onPress={showSummary}>
                    <Text style={styles.summaryText}>My Summary</Text>
                </TouchableOpacity>
            </View>

            <SectionList sections={mydata} renderItem={renderItem}
            renderSectionHeader={({section:{title,icon,bgcolor}})=>(
                <View style={[styles.headerRow,{backgroundColor:bgcolor}]}>
                    <FontAwesome6 name={icon} size={18} color="#000000" />
                    <Text style={styles.headerText}>{title}</Text>
                </View>
            )}/>
        </View>
    );
};

export default Home;
