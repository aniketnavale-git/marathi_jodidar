import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Appbar, Button, Card, Text, useTheme } from 'react-native-paper';
import { useLanguage } from '../context/LanguageContext';

export const PlanScreen = () => {
  const theme = useTheme();
  const { t, language } = useLanguage();
  const isMr = language === 'mr';
  const plans = isMr
    ? [
        { name: 'मूलभूत', price: 'मोफत', features: ['प्रोफाइल ब्राउझ करा', 'मर्यादित कनेक्शन'] },
        { name: 'प्रीमियम', price: '₹९९९ / महिना', features: ['अमर्यादित कनेक्शन', 'तुमचे प्रोफाइल अधिक लोकांपर्यंत पोहोचवा'] },
      ]
    : [
        { name: 'Basic', price: 'Free', features: ['Browse profiles', 'Limited connections'] },
        { name: 'Premium', price: '₹999 / month', features: ['Unlimited connections', 'Reach more compatible profiles'] },
      ];

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar style="light" />
      <Appbar.Header style={[styles.appbar, { backgroundColor: theme.colors.primary }]}>
        <Appbar.Content
          title={t('tabPlan')}
          titleStyle={[styles.appbarTitle, { color: theme.colors.onPrimary }]}
        />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.content}>
        <Text variant="headlineSmall" style={[styles.title, { color: theme.colors.onSurface }]}>
          {isMr ? 'तुमच्यासाठी योग्य प्लॅन निवडा' : 'Choose the right plan for you'}
        </Text>
        <Text variant="bodyMedium" style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}>
          {isMr ? 'अधिक चांगल्या जुळण्या आणि कनेक्शन मिळवा.' : 'Get more meaningful matches and connections.'}
        </Text>
        {plans.map((plan, index) => (
          <Card
            key={plan.name}
            mode="elevated"
            elevation={1}
            style={[
              styles.card,
              {
                backgroundColor: theme.colors.surface,
                borderColor: index === 1 ? theme.colors.primary : theme.colors.outlineVariant,
              },
            ]}
          >
            <Card.Content>
              <Text variant="titleLarge" style={{ color: theme.colors.onSurface, fontWeight: '700' }}>
                {plan.name}
              </Text>
              <Text variant="headlineSmall" style={[styles.price, { color: theme.colors.primary }]}>
                {plan.price}
              </Text>
              <View style={styles.features}>
                {plan.features.map((feature) => (
                  <Text key={feature} variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                    • {feature}
                  </Text>
                ))}
              </View>
              <Button
                mode={index === 1 ? 'contained' : 'outlined'}
                buttonColor={index === 1 ? theme.colors.primary : undefined}
                textColor={index === 1 ? theme.colors.onPrimary : theme.colors.primary}
                style={index === 0 ? { borderColor: theme.colors.primary } : undefined}
                onPress={() => {}}
              >
                {index === 1 ? (isMr ? 'प्रीमियम निवडा' : 'Choose Premium') : (isMr ? 'सध्याचा प्लॅन' : 'Current plan')}
              </Button>
            </Card.Content>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  appbar: { elevation: 0 },
  appbarTitle: { fontSize: 20, fontWeight: '600' },
  content: { padding: 16, gap: 14 },
  title: { fontWeight: '700' },
  subtitle: { marginTop: -6 },
  card: { borderRadius: 14, borderWidth: 1 },
  price: { marginTop: 8, fontWeight: '700' },
  features: { gap: 8, marginVertical: 16 },
});

export default PlanScreen;
