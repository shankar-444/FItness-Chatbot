
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface ChatBubbleProps {
    content: string;
    isUser: boolean;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ content, isUser }) => {
    return (
        <View style={[
            styles.container,
            isUser ? styles.userContainer : styles.botContainer
        ]}>
            {isUser ? (
                <LinearGradient
                    colors={['#00C6FF', '#0072FF']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.gradient}
                >
                    <Text style={styles.userText}>{content}</Text>
                </LinearGradient>
            ) : (
                <View style={styles.botBubble}>
                    <Text style={styles.botText}>{content}</Text>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        alignItems: 'flex-start',
        marginVertical: 8,
        paddingHorizontal: 16,
    },
    userContainer: {
        alignItems: 'flex-end',
    },
    botContainer: {
        alignItems: 'flex-start',
    },
    gradient: {
        padding: 16,
        borderRadius: 20,
        borderBottomRightRadius: 4,
        maxWidth: '85%',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    botBubble: {
        backgroundColor: '#2C2C2E',
        padding: 16,
        borderRadius: 20,
        borderBottomLeftRadius: 4,
        maxWidth: '85%',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    userText: {
        color: '#FFFFFF',
        fontSize: 16,
        lineHeight: 24,
        fontWeight: '500',
    },
    botText: {
        color: '#E0E0E0',
        fontSize: 16,
        lineHeight: 24,
    },
});
