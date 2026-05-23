import * as React from "react";
import { Text, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Cellularconnection from "../assets/cellularconnection"
import Wifi from "../assets/wifi"
import Cap from "../assets/cap"
import Frame86 from "../assets/frame86"

const SignupScreen = () => {

    return (
        <SafeAreaView style={[styles.signupScreen, styles.frameChildLayout]}>
            <View style={styles.statusBarIphoneParent}>
                <View style={styles.statusBarIphone}>
                    <View style={[styles.frame, styles.frameFlexBox]}>
                        <View style={[styles.time, styles.timeFlexBox]}>
                            <Text style={styles.time1}>9:41</Text>
                        </View>
                        <View style={[styles.dynamicIslandSpacer, styles.timeFlexBox]} />
                        <View style={[styles.levels, styles.timeFlexBox]}>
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
                <View style={styles.frameWrapper}>
                    <View style={styles.frameContainer}>
                        <View style={[styles.frameParent, styles.frameFlexBox]}>
                            <View style={styles.frameGroup}>
                                <View style={styles.frameView}>
                                    <View style={styles.frameParent1}>
                                        <Frame86 style={[styles.frameChild, styles.frameChildLayout]} />
                                        <View style={styles.verifyEmailWrapper}>
                                            <Text style={[styles.verifyEmail, styles.verifyEmailTypo]}>Verify Email</Text>
                                        </View>
                                        <Text style={[styles.aVerificationCode, styles.verifyEmailTypo]}>A verification code has been sent to your university email. Enter 5-digit code sent to lo23rt@student.exerter.ac.uk.</Text>
                                    </View>
                                    <View style={styles.frameParent2}>
                                        <View style={[styles.frameItem, styles.borderBorder]} />
                                        <View style={[styles.frameItem, styles.borderBorder]} />
                                        <View style={[styles.frameItem, styles.borderBorder]} />
                                        <View style={[styles.frameItem, styles.borderBorder]} />
                                        <View style={[styles.frameItem, styles.borderBorder]} />
                                    </View>
                                </View>
                                <View style={styles.verificationCodeExpiredPleWrapper}>
                                    <Text style={[styles.verificationCodeExpired, styles.signUpTypo]}>Verification Code expired. Please request a new one below</Text>
                                </View>
                            </View>
                            <View style={styles.buttonMainParent}>
                                <View style={[styles.buttonMain, styles.buttonFlexBox]}>
                                    <Text style={[styles.signUp, styles.signUpTypo]}>Resend code</Text>
                                </View>
                                <View style={[styles.buttonSecondary, styles.buttonFlexBox]}>
                                    <Text style={[styles.createAccount, styles.signUpTypo]}>Edit Email</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        </SafeAreaView>);
};

const styles = StyleSheet.create({
    frameChildLayout: {
        overflow: "hidden",
        width: "100%"
    },
    frameFlexBox: {
        gap: 0,
        justifyContent: "space-between"
    },
    timeFlexBox: {
        justifyContent: "center",
        alignItems: "center"
    },
    borderBorder: {
        borderWidth: 1,
        borderStyle: "solid"
    },
    borderPosition: {
        left: "50%",
        position: "absolute"
    },
    verifyEmailTypo: {
        textAlign: "left",
        fontFamily: "Cabinet Grotesk"
    },
    signUpTypo: {
        lineHeight: 26,
        fontSize: 16,
        textAlign: "left",
        fontFamily: "Cabinet Grotesk"
    },
    buttonFlexBox: {
        paddingVertical: 16,
        paddingHorizontal: 10,
        borderRadius: 16,
        justifyContent: "center",
        flexDirection: "row",
        alignSelf: "stretch",
        alignItems: "center"
    },
    time1: {
        fontSize: 17,
        lineHeight: 22,
        fontWeight: "600",
        fontFamily: "SF Pro",
        color: "#000",
        textAlign: "center"
    },
    time: {
        paddingLeft: 16,
        paddingRight: 6,
        flexDirection: "row",
        flex: 1
    },
    dynamicIslandSpacer: {
        width: 124,
        height: 10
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
        flexDirection: "row",
        flex: 1
    },
    frame: {
        flexDirection: "row",
        alignSelf: "stretch",
        alignItems: "center"
    },
    statusBarIphone: {
        height: 50,
        paddingTop: 21,
        alignSelf: "stretch"
    },
    frameChild: {
        maxWidth: "100%",
        height: 36,
        alignSelf: "stretch",
        overflow: "hidden",
        width: "100%"
    },
    verifyEmail: {
        fontSize: 32,
        letterSpacing: -1.9,
        color: "#00523d",
        fontWeight: "700"
    },
    verifyEmailWrapper: {
        flexDirection: "row",
        alignSelf: "stretch"
    },
    aVerificationCode: {
        fontSize: 18,
        color: "#000505",
        alignSelf: "stretch"
    },
    frameParent1: {
        gap: 8,
        alignSelf: "stretch"
    },
    frameItem: {
        borderRadius: 12,
        backgroundColor: "#f4f6f5",
        borderColor: "#ff3e41",
        width: 56,
        height: 56,
        justifyContent: "center",
        alignItems: "center"
    },
    frameParent2: {
        gap: 14,
        flexDirection: "row",
        alignItems: "center"
    },
    frameView: {
        gap: 40,
        alignSelf: "stretch",
        alignItems: "center"
    },
    verificationCodeExpired: {
        color: "#ff3e41",
        width: 322,
        flex: 1
    },
    verificationCodeExpiredPleWrapper: {
        justifyContent: "flex-end",
        alignSelf: "stretch",
        alignItems: "center"
    },
    frameGroup: {
        gap: 16,
        width: 342
    },
    signUp: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 16
    },
    buttonMain: {
        backgroundColor: "#00523d"
    },
    createAccount: {
        color: "#00523d",
        fontWeight: "700"
    },
    buttonSecondary: {
        borderColor: "#00523d",
        borderWidth: 1,
        borderStyle: "solid",
        backgroundColor: "#fff",
        paddingVertical: 16,
        paddingHorizontal: 10,
        borderRadius: 16
    },
    buttonMainParent: {
        gap: 16,
        alignSelf: "stretch"
    },
    frameParent: {
        paddingBottom: 24,
        width: 342,
        flex: 1
    },
    frameContainer: {
        height: 745,
        paddingBottom: 32,
        width: 342
    },
    frameWrapper: {
        height: 438,
        paddingHorizontal: 16,
        paddingVertical: 0,
        alignSelf: "stretch",
        alignItems: "center"
    },
    statusBarIphoneParent: {
        top: 0,
        left: 0,
        width: 375,
        gap: 17,
        alignItems: "center",
        position: "absolute",
        height: 812
    },
    signupScreen: {
        height: 812,
        overflow: "hidden",
        width: "100%",
        flex: 1,
        backgroundColor: "#fff"
    }
});

export default SignupScreen;
