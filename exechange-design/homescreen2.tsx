import * as React from "react";
import { StyleSheet, View, Text, Pressable, ScrollView, ImageBackground, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Group3 from "../assets/group3"
import Heartaltsvgrepocom from "../assets/heartaltsvgrepocom"
import Shoppingbag3svgrepocom from "../assets/shoppingbag3svgrepocom"
import Frame117 from "../assets/frame117"
import Heartaltsvgrepocom1 from "../assets/heartaltsvgrepocom1"
import Frame1171 from "../assets/frame1171"
import Heartaltsvgrepocom2 from "../assets/heartaltsvgrepocom2"
import Frame1172 from "../assets/frame1172"
import Heartaltsvgrepocom3 from "../assets/heartaltsvgrepocom3"
import Cellularconnection from "../assets/cellularconnection"
import Wifi from "../assets/wifi"
import Cap from "../assets/cap"
import Homesmileanglesvgrepocom from "../assets/homesmileanglesvgrepocom"
import Searchalt2svgrepocom from "../assets/searchalt2svgrepocom"
import Plussquaresvgrepocom from "../assets/plussquaresvgrepocom"
import Messagesquarelistsvgrepocom from "../assets/messagesquarelistsvgrepocom"
import Profilecirclesvgrepocom from "../assets/profilecirclesvgrepocom"

const LogInScreen = () => {

    return (
        <SafeAreaView style={styles.loginScreen}>
            <View style={[styles.frameParent, styles.frameParentPosition]}>
                <View style={[styles.groupParent, styles.frameParentFlexBox]}>
                    <Group3 style={styles.frameChild} width={100} height={21} />
                    <View style={[styles.heartAltSvgrepocomParent, styles.svgrepocomParentFlexBox]}>
                        <Heartaltsvgrepocom style={styles.heartAltSvgrepocomIcon} width={32} height={32} />
                        <Shoppingbag3svgrepocom style={styles.heartAltSvgrepocomIcon} width={32} height={32} />
                    </View>
                </View>
                <View style={[styles.frameGroup, styles.frameSpaceBlock]}>
                    <View style={styles.findWhatYouLikeParent}>
                        <Text style={[styles.findWhatYou, styles.textTypo]}>{`Find what you like `}</Text>
                        <Text style={[styles.tellUsWhat, styles.textTypo]}>{`Tell us what you like to personalize your feed `}</Text>
                    </View>
                    <Pressable style={styles.buttonSecondaryWrapper} onPress={() => { }}>
                        <View style={[styles.buttonSecondary, styles.borderBorder]}>
                            <Text style={styles.personalize}>Personalize</Text>
                        </View>
                    </Pressable>
                </View>
                <View style={[styles.topCategoriesParent, styles.frameSpaceBlock]}>
                    <Text style={[styles.topCategories, styles.textTypo]}>{`Top Categories `}</Text>
                    <ScrollView style={styles.frameContainer} contentContainerStyle={styles.frameContainer5Content}>
                        <ImageBackground style={[styles.frameWrapper, styles.frameWrapperSpaceBlock]} resizeMode="cover" source="Frame 132.png">
                            <View style={styles.phonesWrapper}>
                                <Text style={styles.phones}>Phones</Text>
                            </View>
                        </ImageBackground>
                        <ImageBackground style={[styles.frameWrapper, styles.frameWrapperSpaceBlock]} resizeMode="cover" source="Frame 137.png">
                            <View style={styles.phonesWrapper}>
                                <Text style={styles.phones}>Shoes</Text>
                            </View>
                        </ImageBackground>
                        <ImageBackground style={[styles.frameWrapper, styles.frameWrapperSpaceBlock]} resizeMode="cover" source="Frame 136.png">
                            <View style={styles.phonesWrapper}>
                                <Text style={styles.phones}>Controllers</Text>
                            </View>
                        </ImageBackground>
                        <ImageBackground style={[styles.frameWrapper, styles.frameWrapperSpaceBlock]} resizeMode="cover" source="Frame 138.png">
                            <View style={styles.phonesWrapper}>
                                <Text style={styles.phones}>Laptops</Text>
                            </View>
                        </ImageBackground>
                    </ScrollView>
                </View>
                <ScrollView style={styles.productCardParent} contentContainerStyle={styles.frameContainer15Content}>
                    <View style={[styles.productCard, styles.productCardLayout]}>
                        <Image style={styles.productCardChild} resizeMode="cover" source="Rectangle 7.png" />
                        <View style={[styles.frameView, styles.frameSpaceBlock]}>
                            <View style={styles.primakParent}>
                                <Text style={[styles.primak, styles.mizufTypo]}>Primak</Text>
                                <Text style={[styles.tellUsWhat, styles.textTypo]}>Large</Text>
                                <Text style={[styles.text, styles.textTypo]}>£9.99</Text>
                            </View>
                            <Frame117 style={styles.frameItem} width={40} height={40} />
                        </View>
                        <View style={[styles.frameParent1, styles.frameParentFlexBox]}>
                            <View style={styles.ellipseParent}>
                                <Image style={styles.frameInner} resizeMode="cover" source="Ellipse 2.png" />
                                <View style={styles.phonesWrapper}>
                                    <Text style={[styles.mizuf, styles.mizufTypo]}>Mizu.f</Text>
                                </View>
                            </View>
                            <View style={[styles.heartAltSvgrepocomGroup, styles.productCardLayout]}>
                                <Heartaltsvgrepocom1 style={styles.svgrepocomIconLayout} width={24} height={24} />
                                <Text style={[styles.text1, styles.textTypo]}>71</Text>
                            </View>
                        </View>
                    </View>
                    <View style={[styles.productCard, styles.productCardLayout]}>
                        <Image style={styles.productCardChild} resizeMode="cover" source="Rectangle 7.png" />
                        <View style={[styles.frameView, styles.frameSpaceBlock]}>
                            <View style={styles.primakParent}>
                                <Text style={[styles.primak, styles.mizufTypo]}>Nike</Text>
                                <Text style={[styles.tellUsWhat, styles.textTypo]}>11.5</Text>
                                <Text style={[styles.text, styles.textTypo]}>£9.99</Text>
                            </View>
                            <Frame1171 width={40} height={40} />
                        </View>
                        <View style={[styles.frameParent1, styles.frameParentFlexBox]}>
                            <View style={styles.ellipseParent}>
                                <Image style={styles.frameInner} resizeMode="cover" source="Ellipse 2.png" />
                                <View style={styles.phonesWrapper}>
                                    <Text style={[styles.mizuf, styles.mizufTypo]}>Sheena.g</Text>
                                </View>
                            </View>
                            <View style={[styles.heartAltSvgrepocomGroup, styles.productCardLayout]}>
                                <Heartaltsvgrepocom2 style={styles.svgrepocomIconLayout} width={24} height={24} />
                                <Text style={[styles.text1, styles.textTypo]}>23</Text>
                            </View>
                        </View>
                    </View>
                    <View style={[styles.productCard, styles.productCardLayout]}>
                        <Image style={styles.productCardChild} resizeMode="cover" source="Rectangle 7.png" />
                        <View style={[styles.frameView, styles.frameSpaceBlock]}>
                            <View style={styles.primakParent}>
                                <Text style={[styles.primak, styles.mizufTypo]}>Primak</Text>
                                <Text style={[styles.tellUsWhat, styles.textTypo]}>11.5</Text>
                                <Text style={[styles.text, styles.textTypo]}>£9.99</Text>
                            </View>
                            <Frame1172 width={40} height={40} />
                        </View>
                        <View style={[styles.frameParent1, styles.frameParentFlexBox]}>
                            <View style={styles.ellipseParent}>
                                <Image style={styles.frameInner} resizeMode="cover" source="Ellipse 2.png" />
                                <View style={styles.phonesWrapper}>
                                    <Text style={[styles.mizuf, styles.mizufTypo]}>Sheena.g</Text>
                                </View>
                            </View>
                            <View style={[styles.heartAltSvgrepocomGroup, styles.productCardLayout]}>
                                <Heartaltsvgrepocom3 style={styles.svgrepocomIconLayout} width={24} height={24} />
                                <Text style={[styles.text1, styles.textTypo]}>23</Text>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </View>
            <View style={[styles.statusBarIphone, styles.frameParentPosition]}>
                <View style={[styles.frame, styles.frameParentFlexBox]}>
                    <View style={styles.time}>
                        <Text style={styles.time1}>9:41</Text>
                    </View>
                    <View style={styles.dynamicIslandSpacer} />
                    <View style={styles.levels}>
                        <Cellularconnection style={styles.cellularConnectionIcon} width={19} height={12} />
                        <Wifi style={styles.wifiIcon} width={17} height={12} />
                        <View style={styles.battery}>
                            <View style={[styles.border, styles.borderBorder]} />
                            <Cap style={[styles.capIcon, styles.borderPosition]} />
                            <View style={[styles.capacity, styles.borderPosition]} />
                        </View>
                    </View>
                </View>
            </View>
            <View style={[styles.frameParent6, styles.frameParentFlexBox]}>
                <View style={[styles.homeSmileAngleSvgrepocomParent, styles.svgrepocomParentFlexBox]}>
                    <Homesmileanglesvgrepocom style={styles.svgrepocomIconLayout} width={24} height={24} />
                    <Text style={styles.home}>{`Home `}</Text>
                </View>
                <View style={[styles.homeSmileAngleSvgrepocomParent, styles.svgrepocomParentFlexBox]}>
                    <Searchalt2svgrepocom style={styles.svgrepocomIconLayout} width={24} height={24} />
                    <Text style={styles.sellTypo}>Search</Text>
                </View>
                <View style={[styles.homeSmileAngleSvgrepocomParent, styles.svgrepocomParentFlexBox]}>
                    <Plussquaresvgrepocom style={styles.svgrepocomIconLayout} width={24} height={24} />
                    <Text style={[styles.sell, styles.sellTypo]}>Sell</Text>
                </View>
                <View style={[styles.homeSmileAngleSvgrepocomParent, styles.svgrepocomParentFlexBox]}>
                    <Messagesquarelistsvgrepocom style={styles.svgrepocomIconLayout} width={24} height={24} />
                    <Text style={styles.sellTypo}>Messages</Text>
                </View>
                <View style={[styles.homeSmileAngleSvgrepocomParent, styles.svgrepocomParentFlexBox]}>
                    <Profilecirclesvgrepocom style={styles.svgrepocomIconLayout} width={24} height={24} />
                    <Text style={styles.sellTypo}>Profile</Text>
                </View>
            </View>
        </SafeAreaView>);
};

const styles = StyleSheet.create({
    frameContainer5Content: {
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "flex-start",
        gap: 16
    },
    frameContainer15Content: {
        flexDirection: "column",
        paddingHorizontal: 0,
        paddingVertical: 16,
        alignItems: "flex-start",
        justifyContent: "flex-start",
        gap: 16
    },
    frameParentPosition: {
        width: 375,
        marginLeft: -187.5,
        left: "50%",
        position: "absolute"
    },
    frameParentFlexBox: {
        gap: 0,
        justifyContent: "space-between",
        flexDirection: "row"
    },
    svgrepocomParentFlexBox: {
        gap: 8,
        alignItems: "center"
    },
    frameSpaceBlock: {
        paddingVertical: 8,
        alignSelf: "stretch"
    },
    textTypo: {
        textAlign: "left",
        fontFamily: "Cabinet Grotesk",
        lineHeight: 22
    },
    borderBorder: {
        borderWidth: 1,
        borderStyle: "solid"
    },
    frameWrapperSpaceBlock: {
        paddingVertical: 4,
        paddingHorizontal: 8,
        flexDirection: "row"
    },
    productCardLayout: {
        borderRadius: 16,
        justifyContent: "center"
    },
    mizufTypo: {
        fontWeight: "500",
        textAlign: "left",
        fontFamily: "Cabinet Grotesk",
        lineHeight: 22
    },
    borderPosition: {
        left: "50%",
        position: "absolute"
    },
    sellTypo: {
        color: "#738c88",
        lineHeight: 10,
        fontSize: 12,
        textAlign: "center",
        fontFamily: "Cabinet Grotesk"
    },
    frameChild: {},
    heartAltSvgrepocomIcon: {
        overflow: "hidden"
    },
    heartAltSvgrepocomParent: {
        flexDirection: "row"
    },
    groupParent: {
        height: 52,
        paddingVertical: 19,
        paddingHorizontal: 16,
        alignSelf: "stretch",
        alignItems: "center",
        backgroundColor: "#fff"
    },
    findWhatYou: {
        fontSize: 24,
        color: "#001919",
        fontWeight: "700",
        fontFamily: "Cabinet Grotesk",
        lineHeight: 22
    },
    tellUsWhat: {
        fontSize: 16,
        color: "#001919",
        fontFamily: "Cabinet Grotesk",
        lineHeight: 22
    },
    findWhatYouLikeParent: {
        gap: 4
    },
    personalize: {
        lineHeight: 26,
        color: "#00523d",
        fontSize: 14,
        textAlign: "left",
        fontFamily: "Cabinet Grotesk",
        fontWeight: "700"
    },
    buttonSecondary: {
        borderColor: "#00523d",
        paddingHorizontal: 10,
        justifyContent: "center",
        borderRadius: 12,
        paddingVertical: 8,
        alignSelf: "stretch",
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff"
    },
    buttonSecondaryWrapper: {
        alignSelf: "stretch"
    },
    frameGroup: {
        gap: 10,
        backgroundColor: "#e0fff7",
        paddingHorizontal: 16
    },
    topCategories: {
        fontSize: 16,
        color: "#001919",
        fontWeight: "700",
        fontFamily: "Cabinet Grotesk",
        lineHeight: 22
    },
    phones: {
        color: "#000a0a",
        fontSize: 14,
        textAlign: "left",
        fontFamily: "Cabinet Grotesk",
        fontWeight: "700",
        lineHeight: 22
    },
    phonesWrapper: {
        justifyContent: "center"
    },
    frameWrapper: {
        width: 90,
        height: 90,
        borderRadius: 12
    },
    frameContainer: {
        width: 359,
        maxWidth: 359,
        flex: 1
    },
    topCategoriesParent: {
        gap: 10,
        paddingHorizontal: 16,
        backgroundColor: "#fff"
    },
    productCardChild: {
        maxWidth: "100%",
        height: 343,
        zIndex: 0,
        overflow: "hidden",
        alignSelf: "stretch",
        width: "100%"
    },
    primak: {
        fontSize: 20,
        color: "#001919"
    },
    text: {
        color: "#00c897",
        fontSize: 16,
        fontWeight: "700",
        fontFamily: "Cabinet Grotesk",
        lineHeight: 22
    },
    primakParent: {
        width: 120,
        gap: 4
    },
    frameItem: {},
    frameView: {
        alignItems: "flex-end",
        zIndex: 1,
        backgroundColor: "#e0fff7",
        gap: 0,
        justifyContent: "space-between",
        flexDirection: "row",
        paddingHorizontal: 16
    },
    frameInner: {
        width: 38,
        height: 38
    },
    mizuf: {
        color: "#d1feff",
        fontSize: 16
    },
    ellipseParent: {
        gap: 10,
        flexDirection: "row",
        alignItems: "center"
    },
    svgrepocomIconLayout: {
        overflow: "hidden"
    },
    text1: {
        width: 20,
        fontSize: 16,
        color: "#001919",
        fontFamily: "Cabinet Grotesk",
        lineHeight: 22
    },
    heartAltSvgrepocomGroup: {
        paddingVertical: 4,
        paddingHorizontal: 8,
        flexDirection: "row",
        backgroundColor: "#e0fff7"
    },
    frameParent1: {
        top: 273,
        left: 0,
        padding: 16,
        zIndex: 2,
        width: 343,
        position: "absolute",
        justifyContent: "space-between"
    },
    productCard: {
        width: 343,
        overflow: "hidden",
        alignItems: "center"
    },
    productCardParent: {
        flex: 1
    },
    frameParent: {
        top: 50,
        alignItems: "center"
    },
    time1: {
        fontSize: 17,
        fontWeight: "600",
        fontFamily: "SF Pro",
        color: "#000",
        textAlign: "center",
        lineHeight: 22
    },
    time: {
        paddingLeft: 16,
        paddingRight: 6,
        justifyContent: "center",
        flexDirection: "row",
        alignItems: "center",
        flex: 1
    },
    dynamicIslandSpacer: {
        width: 124,
        height: 10,
        justifyContent: "center",
        alignItems: "center"
    },
    cellularConnectionIcon: {},
    wifiIcon: {},
    border: {
        height: "100%",
        marginLeft: -13.65,
        top: "0%",
        bottom: "0%",
        borderRadius: 4,
        borderColor: "#000",
        width: 25,
        opacity: 0.35,
        left: "50%",
        position: "absolute"
    },
    capIcon: {
        height: "31.54%",
        marginLeft: 12.35,
        top: "36.78%",
        bottom: "31.68%",
        maxHeight: "100%",
        width: 1,
        opacity: 0.4
    },
    capacity: {
        height: "69.23%",
        marginLeft: -11.65,
        top: "15.38%",
        bottom: "15.38%",
        borderRadius: 3,
        backgroundColor: "#000",
        width: 21
    },
    battery: {
        width: 27,
        height: 13
    },
    levels: {
        paddingLeft: 6,
        paddingRight: 16,
        gap: 7,
        justifyContent: "center",
        flexDirection: "row",
        alignItems: "center",
        flex: 1
    },
    frame: {
        alignSelf: "stretch",
        alignItems: "center"
    },
    statusBarIphone: {
        top: 0,
        height: 50,
        paddingTop: 21
    },
    home: {
        lineHeight: 10,
        fontSize: 12,
        textAlign: "center",
        color: "#00523d",
        fontFamily: "Cabinet Grotesk",
        fontWeight: "700"
    },
    homeSmileAngleSvgrepocomParent: {
        width: 60,
        padding: 4,
        justifyContent: "center"
    },
    sell: {
        width: 36
    },
    frameParent6: {
        bottom: 0,
        paddingTop: 8,
        paddingBottom: 24,
        paddingHorizontal: 16,
        width: 375,
        marginLeft: -187.5,
        left: "50%",
        position: "absolute",
        backgroundColor: "#fff"
    },
    loginScreen: {
        height: 812,
        width: "100%",
        flex: 1,
        backgroundColor: "#fff"
    }
});

export default LogInScreen;
