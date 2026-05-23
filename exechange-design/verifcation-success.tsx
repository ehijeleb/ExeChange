import * as React from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Frame85 from "../assets/frame85"

const VerificationSuccess = () => {

    return (
        <SafeAreaView style={styles.verificationSuccess}>
            <View style={styles.frameParent}>
                <View style={[styles.frameGroup, styles.frameGroupFlexBox]}>
                    <Frame85 style={styles.frameChild} width={69} height={69} />
                    <Text style={[styles.emailVerified, styles.signUpTypo]}>Email Verified</Text>
                </View>
                <View style={styles.frameWrapper}>
                    <Pressable style={styles.buttonMainWrapper} onPress={() => { }}>
                        <View style={[styles.buttonMain, styles.frameGroupFlexBox]}>
                            <Text style={[styles.signUp, styles.signUpTypo]}>Go to Home</Text>
                        </View>
                    </Pressable>
                </View>
            </View>
        </SafeAreaView>);
};

const styles = StyleSheet.create({
    frameGroupFlexBox: {
        justifyContent: "center",
        alignItems: "center"
    },
    signUpTypo: {
        textAlign: "left",
        fontFamily: "Cabinet Grotesk",
        fontWeight: "700"
    },
    frameChild: {
        borderRadius: 87
    },
    emailVerified: {
        fontSize: 32,
        lineHeight: 30,
        color: "#00523d"
    },
    frameGroup: {
        width: 351,
        gap: 12
    },
    signUp: {
        fontSize: 16,
        lineHeight: 26,
        color: "#fff"
    },
    buttonMain: {
        borderRadius: 16,
        backgroundColor: "#00523d",
        flexDirection: "row",
        paddingHorizontal: 10,
        paddingVertical: 16,
        alignSelf: "stretch"
    },
    buttonMainWrapper: {
        alignSelf: "stretch"
    },
    frameWrapper: {
        padding: 10,
        alignSelf: "stretch"
    },
    frameParent: {
        position: "absolute",
        top: 263,
        left: 16,
        width: 340,
        height: 373,
        justifyContent: "space-between",
        gap: 0,
        alignItems: "center"
    },
    verificationSuccess: {
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        backgroundColor: "#fff",
        flex: 1,
        width: "100%",
        height: 681,
        overflow: "hidden"
    }
});

export default VerificationSuccess;
