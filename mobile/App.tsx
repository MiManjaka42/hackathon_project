import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, Text, View, ActivityIndicator, TouchableOpacity, 
  ScrollView, Platform, Alert, Dimensions, Modal, Animated, Easing
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';

const { width, height } = Dimensions.get('window');

// ── CONFIG ──
const getBaseUrl = () => 'http://192.168.88.34:3000';
const API_URL = getBaseUrl();
const USER_ID = '0bb39d48-0f06-4ddb-a4dc-687f8a8950d4';

// ── TYPES ──
interface Dish {
  id: string;
  name: string;
  description: string;
  price: string;
  prepTime: string;
  tags: string[];
}
interface RecItem {
  dish: Dish;
  score: number;
  explanation: string;
}
interface RecommendationResponse {
  main: RecItem;
  alternatives: RecItem[];
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [recommendation, setRecommendation] = useState<RecommendationResponse | null>(null);
  
  // App State
  const [activeItem, setActiveItem] = useState<RecItem | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    fetchRecommendation();
  }, []);

  const fetchRecommendation = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/recommendation`, {
        params: { userId: USER_ID },
        timeout: 10000
      });
      setRecommendation(response.data);
      setActiveItem(response.data.main);
    } catch (error: any) {
      console.error(error.message);
      Alert.alert('Erreur', 'API injoignable. Vérifiez votre connexion WiFi.');
    } finally {
      setLoading(false);
    }
  };

  const handleFeedback = async (dishId: string, action: string) => {
    setModalVisible(false);
    try {
      await axios.post(`${API_URL}/preferences`, { userId: USER_ID, dishId, action });
      fetchRecommendation(); 
    } catch (error) {
      Alert.alert('Erreur', 'Votre choix n\'a pas pu être envoyé.');
    }
  };

  // Helper for determining emoji
  const getEmoji = (name: string) => {
    if (name.toLowerCase().includes('akoho')) return '🍗';
    if (name.toLowerCase().includes('kisoa') || name.toLowerCase().includes('kitoza')) return '🥓';
    if (name.toLowerCase().includes('omby')) return '🥩';
    if (name.toLowerCase().includes('vary')) return '🌾';
    if (name.toLowerCase().includes('mofo')) return '🫓';
    if (name.toLowerCase().includes('lasopy')) return '🥣';
    return '🥘';
  };

  const getFrenchDate = () => {
    const days = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
    const months = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
    const d = new Date();
    return `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  };

  const getFutureDayName = (index: number) => {
    if (index === 0) return "Aujourd'hui";
    if (index === 1) return "Demain";
    const days = ['Dim.', 'Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.'];
    const d = new Date();
    d.setDate(d.getDate() + index);
    return days[d.getDay()];
  };

  const renderOrbs = () => (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <View style={[styles.orb, { width: 420, height: 420, backgroundColor: '#7c3aed', top: -120, left: -100 }]} />
      <View style={[styles.orb, { width: 300, height: 300, backgroundColor: '#e91e8c', top: 200, right: -80 }]} />
      <View style={[styles.orb, { width: 350, height: 350, backgroundColor: '#f97316', bottom: 100, left: 30 }]} />
      {/* Simulate heavy blur with BlurView layer */}
      <BlurView intensity={80} style={StyleSheet.absoluteFill} tint="default" />
    </View>
  );

  if (loading && !recommendation) {
    return (
      <LinearGradient colors={['#2a1e6e', '#452b82', '#76318e', '#d14334', '#ed872d']} style={styles.appBg}>
        {renderOrbs()}
        <View style={styles.loadingCenter}>
          <ActivityIndicator size="large" color="#FFD166" />
          <Text style={styles.loadingText}>Recherche de plat...</Text>
        </View>
      </LinearGradient>
    );
  }

  const allMeals = recommendation ? [recommendation.main, ...recommendation.alternatives] : [];
  const currentDish = activeItem?.dish;

  return (
    <LinearGradient 
      colors={['#2a1e6e', '#452b82', '#76318e', '#d14334', '#ed872d', '#f5a623']} 
      style={styles.appBg}
    >
      {renderOrbs()}
      
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
          
          {/* HEADER */}
          <View style={styles.header}>
            <View>
              <Text style={styles.appTitle}>Met'Ho Loka</Text>
              <Text style={styles.location}>Antananarivo</Text>
              <Text style={styles.locationSub}>{getFrenchDate()}</Text>
            </View>
            <TouchableOpacity style={styles.headerIcon} onPress={fetchRecommendation}>
              <Ionicons name="refresh" size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* TICKER */}
          <View style={styles.ticker}>
            <Text style={styles.tickerText} numberOfLines={1}>
              🍽️ Romazava - Un délice malgache • 🌿 Vary sy laoka — La tradition • 💛 Met'Ho Loka
            </Text>
          </View>

          {/* HERO CARD */}
          {currentDish && (
            <View style={styles.heroCard}>
              <Text style={styles.heroLabel}>🍽️ Menu du Jour</Text>
              <Text style={styles.heroEmoji}>{getEmoji(currentDish.name)}</Text>
              
              <Text style={styles.heroName}>{currentDish.name.replace(' sy ', '\nsy ')}</Text>
              
              <View style={styles.pills}>
                {currentDish.tags?.slice(0, 3).map((tag, idx) => (
                  <View key={idx} style={[styles.pill, {backgroundColor: 'rgba(80,200,120,0.15)', borderColor: 'rgba(80,200,120,0.3)'}]}>
                    <Text style={[styles.pillText, {color: '#50c878', textTransform: 'capitalize'}]}>{tag}</Text>
                  </View>
                ))}
              </View>
              
              <Text style={styles.heroDesc}>{currentDish.description}</Text>
              
              <View style={styles.heroStats}>
                <View style={styles.heroStat}>
                  <Text style={styles.statVal}>
                    {currentDish.price === 'cheap' ? '1 500 Ar' : currentDish.price === 'moderate' ? '4 000 Ar' : '10 000 Ar'}
                  </Text>
                  <Text style={styles.statLbl}>💰 Budget</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.heroStat}>
                  <Text style={styles.statVal}>
                    {currentDish.prepTime === 'quick' ? '20 min' : currentDish.prepTime === 'medium' ? '45 min' : '1h 30'}
                  </Text>
                  <Text style={styles.statLbl}>⏱️ Temps</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.heroStat}>
                  <Text style={styles.statVal}>4 pers</Text>
                  <Text style={styles.statLbl}>👨‍👩‍👧‍👦 Personnes</Text>
                </View>
              </View>

              <TouchableOpacity style={styles.heroBtn} onPress={() => setModalVisible(true)}>
                <Text style={styles.heroBtnText}> Voir et Choisir</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* WEEKLY SCROLL (Predictions) */}
          <Text style={styles.sectionTitle}> Prochains Jours</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.weekScroll}>
            {allMeals.map((meal, i) => (
              <TouchableOpacity 
                key={meal.dish.id} 
                style={[styles.weekCard, activeItem?.dish.id === meal.dish.id && styles.weekCardActive]}
                onPress={() => setActiveItem(meal)}
              >
                <Text style={styles.weekDay}>{getFutureDayName(i)}</Text>
                <Text style={styles.weekEmoji}>{getEmoji(meal.dish.name)}</Text>
                <Text style={styles.weekName} numberOfLines={2}>{meal.dish.name}</Text>
                <Text style={styles.weekBudget}>{meal.dish.price === 'cheap' ? 'Éco' : meal.dish.price === 'moderate' ? 'Moyen' : 'Cher'}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* DETAIL GRID */}
          <Text style={styles.sectionTitle}> Vue d'ensemble</Text>
          <View style={styles.detailGrid}>
            <View style={styles.detailCard}>
              <Text style={styles.detailIcon}>💰</Text>
              <Text style={styles.detailLabel}>Budget du jour</Text>
              <Text style={styles.detailValue}>{currentDish?.price === 'cheap' ? '1 500 Ar' : currentDish?.price === 'moderate' ? '4 000 Ar' : '10 000 Ar'}</Text>
              <Text style={styles.detailSub}>Semaine: ~22 000 Ar</Text>
            </View>
            <View style={styles.detailCard}>
              <Text style={styles.detailIcon}>⏱️</Text>
              <Text style={styles.detailLabel}>Temps</Text>
              <Text style={styles.detailValue}>{currentDish?.prepTime === 'quick' ? '20 min' : currentDish?.prepTime === 'medium' ? '45 min' : '1h 30'}</Text>
              <Text style={styles.detailSub}>Moyenne: 35 min</Text>
            </View>
            <View style={styles.detailCard}>
              <Text style={styles.detailIcon}>🌿</Text>
              <Text style={styles.detailLabel}>Santé</Text>
              <Text style={styles.detailValue}>87%</Text>
              <Text style={styles.detailSub}>Plat équilibré</Text>
            </View>
            <View style={styles.detailCard}>
              <Text style={styles.detailIcon}>🔥</Text>
              <Text style={styles.detailLabel}>Difficulté</Text>
              <Text style={styles.detailValue}>Facile</Text>
              <Text style={styles.detailSub}>5 étapes</Text>
            </View>
          </View>

          {/* BUDGET BAR */}
          <Text style={styles.sectionTitle}> Suivi du Budget</Text>
          <View style={[styles.detailCard, { marginTop: 4 }]}>
            <Text style={styles.detailIcon}></Text>
            <Text style={styles.detailLabel}>Budget nécessaire pour la semaine</Text>
            <View style={styles.budgetWrap}>
              <View style={styles.budgetRow}>
                <Text style={styles.budgetTotal}>22 000 Ar</Text>
                <Text style={styles.budgetPerWeek}>/ semaine</Text>
              </View>
              <View style={styles.budgetTrack}>
                <LinearGradient 
                  colors={['#FFD166', '#FF6B6B']} 
                  start={{x:0, y:0}} end={{x:1, y:0}} 
                  style={[styles.budgetFill, { width: '62%' }]} 
                />
              </View>
              <View style={styles.budgetLabels}>
                <Text style={styles.budgetLbl}>Confortable</Text>
                <Text style={styles.budgetLbl}>Strict</Text>
              </View>
            </View>
          </View>

        </ScrollView>
      </View>

      {/* MODAL */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <TouchableOpacity style={StyleSheet.absoluteFill} onPress={() => setModalVisible(false)} />
          
          <LinearGradient colors={['#2d1b69', '#1a0533']} style={styles.modalContent}>
            <View style={styles.modalHandle} />
            <TouchableOpacity style={styles.modalClose} onPress={() => setModalVisible(false)}>
              <Ionicons name="close" size={20} color="rgba(255,255,255,0.5)" />
            </TouchableOpacity>
            
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.modalInner}>
              <Text style={styles.modalEmoji}>{currentDish ? getEmoji(currentDish.name) : '🥘'}</Text>
              <Text style={styles.modalTitle}>{currentDish?.name}</Text>
              <Text style={styles.modalSubtitle}>{currentDish?.description}</Text>

              <View style={styles.modalSection}>
                <Text style={styles.modalSectionTitle}>🎯 Que voulez-vous faire ?</Text>
                
                <TouchableOpacity 
                  style={[styles.actionBtn, { backgroundColor: 'rgba(80,200,120,0.2)', borderColor: 'rgba(80,200,120,0.4)', marginTop: 10 }]}
                  onPress={() => currentDish && handleFeedback(currentDish.id, 'accepted')}
                >
                  <Text style={[styles.actionBtnText, { color: '#50c878' }]}>✅ Oui, c'est parfait !</Text>
                </TouchableOpacity>

                <View style={{flexDirection: 'row', justifyContent: 'space-between', marginTop: 10}}>
                  <TouchableOpacity 
                    style={[styles.actionBtn, { width: '48%', backgroundColor: 'rgba(255,209,102,0.15)', borderColor: 'rgba(255,209,102,0.3)' }]}
                    onPress={() => currentDish && handleFeedback(currentDish.id, 'rejected_too_expensive')}
                  >
                    <Text style={[styles.actionBtnText, { color: '#FFD166', fontSize: 13 }]}>💰 Trop cher</Text>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={[styles.actionBtn, { width: '48%', backgroundColor: 'rgba(255,107,107,0.15)', borderColor: 'rgba(255,107,107,0.3)' }]}
                    onPress={() => currentDish && handleFeedback(currentDish.id, 'rejected_not_interested')}
                  >
                    <Text style={[styles.actionBtnText, { color: '#FF6B6B', fontSize: 13 }]}>❌ Pas intéressé</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.modalSection}>
                <Text style={styles.modalSectionTitle}>💰 Budget</Text>
                <View style={[styles.detailCard, { marginTop: 0 }]}>
                  <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                    <View>
                      <Text style={{fontSize: 28, fontWeight: '800', color: '#fff'}}>{currentDish?.price === 'cheap' ? '1 500 Ar' : currentDish?.price === 'moderate' ? '4 000 Ar' : '10 000 Ar'}</Text>
                      <Text style={{fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: '600'}}>pour 4 personnes</Text>
                    </View>
                    <View style={{alignItems: 'flex-end'}}>
                      <Text style={{fontSize: 13, color: '#FFD166', fontWeight: '700'}}>⏱️ {currentDish?.prepTime === 'quick' ? '20 min' : currentDish?.prepTime === 'medium' ? '45 min' : '1h 30'}</Text>
                      <Text style={{fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 4}}>Préparation</Text>
                    </View>
                  </View>
                </View>
              </View>

              <View style={{height: 40}} />
            </ScrollView>
          </LinearGradient>
        </View>
      </Modal>

    </LinearGradient>
  );
}

// ── STYLES ──
const styles = StyleSheet.create({
  appBg: { flex: 1 },
  orb: { position: 'absolute', borderRadius: 999, opacity: 0.35 },
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 40 },
  loadingCenter: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { color: '#fff', marginTop: 16, fontSize: 16, fontWeight: '600' },
  
  // Header
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 20, marginTop: 20 },
  appTitle: { fontSize: 13, fontWeight: '700', letterSpacing: 2.5, color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' },
  location: { fontSize: 30, fontWeight: 'bold', color: '#fff', letterSpacing: -0.5 },
  locationSub: { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 2 },
  headerIcon: { 
    width: 50, height: 50, borderRadius: 14, 
    backgroundColor: 'rgba(255,255,255,0.13)', borderColor: 'rgba(255,255,255,0.22)', borderWidth: 1,
    alignItems: 'center', justifyContent: 'center' 
  },

  // Ticker
  ticker: { 
    backgroundColor: 'rgba(255,255,255,0.07)', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1,
    borderRadius: 50, paddingVertical: 8, paddingHorizontal: 16, marginBottom: 10 
  },
  tickerText: { fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: '600' },

  // Hero Card
  heroCard: {
    backgroundColor: 'rgba(255,255,255,0.13)', borderColor: 'rgba(255,255,255,0.22)', borderWidth: 1,
    borderRadius: 22, padding: 26, marginVertical: 10, overflow: 'hidden'
  },
  heroLabel: { fontSize: 12, fontWeight: 'bold', letterSpacing: 2, color: '#FFD166', textTransform: 'uppercase', marginBottom: 6 },
  heroName: { fontSize: 36, fontWeight: '900', color: '#fff', lineHeight: 40, letterSpacing: -0.5 },
  heroEmoji: { fontSize: 72, position: 'absolute', top: 20, right: 20 },
  pills: { flexDirection: 'row', gap: 8, marginTop: 12 },
  pill: { borderWidth: 1, borderRadius: 50, paddingVertical: 5, paddingHorizontal: 12 },
  pillText: { fontSize: 11, fontWeight: 'bold' },
  heroDesc: { fontSize: 14, color: 'rgba(255,255,255,0.75)', marginTop: 10, lineHeight: 20, width: '80%' },
  
  heroStats: { flexDirection: 'row', marginTop: 20, alignItems: 'center' },
  heroStat: { marginRight: 20 },
  statVal: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
  statLbl: { fontSize: 11, color: 'rgba(255,255,255,0.5)', fontWeight: '600', marginTop: 1 },
  statDivider: { width: 1, height: 30, backgroundColor: 'rgba(255,255,255,0.22)', marginRight: 20 },
  
  heroBtn: { 
    marginTop: 20, alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,209,102,0.18)', borderColor: 'rgba(255,209,102,0.4)', borderWidth: 1,
    borderRadius: 50, paddingVertical: 10, paddingHorizontal: 20 
  },
  heroBtnText: { fontSize: 13, fontWeight: 'bold', color: '#FFD166', letterSpacing: 0.3 },

  // Week Scroll
  sectionTitle: { fontSize: 11, fontWeight: 'bold', letterSpacing: 2, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', marginTop: 22, marginBottom: 10 },
  weekScroll: { paddingBottom: 6 },
  weekCard: {
    backgroundColor: 'rgba(255,255,255,0.13)', borderColor: 'rgba(255,255,255,0.22)', borderWidth: 1,
    borderRadius: 18, padding: 14, alignItems: 'center', marginRight: 10, width: 85
  },
  weekCardActive: { backgroundColor: 'rgba(255,209,102,0.2)', borderColor: 'rgba(255,209,102,0.55)' },
  weekDay: { fontSize: 11, fontWeight: 'bold', color: 'rgba(255,255,255,0.5)', letterSpacing: 0.5 },
  weekEmoji: { fontSize: 26, marginVertical: 6 },
  weekName: { fontSize: 10, fontWeight: 'bold', color: 'rgba(255,255,255,0.75)', textAlign: 'center' },
  weekBudget: { fontSize: 11, color: '#FFD166', fontWeight: 'bold', marginTop: 4 },

  // Detail Grid
  detailGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 },
  detailCard: { 
    width: '48%', backgroundColor: 'rgba(255,255,255,0.13)', borderColor: 'rgba(255,255,255,0.22)', borderWidth: 1,
    borderRadius: 22, padding: 18, overflow: 'hidden'
  },
  detailIcon: { fontSize: 20, marginBottom: 8 },
  detailLabel: { fontSize: 11, fontWeight: 'bold', color: 'rgba(255,255,255,0.5)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 },
  detailValue: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  detailSub: { fontSize: 12, color: 'rgba(255,255,255,0.75)', fontWeight: '600', marginTop: 4 },

  // Budget
  budgetWrap: { marginTop: 12 },
  budgetRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  budgetTotal: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
  budgetPerWeek: { fontSize: 12, color: '#FFD166', fontWeight: 'bold' },
  budgetTrack: { height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.12)', marginTop: 10, overflow: 'hidden' },
  budgetFill: { height: '100%', borderRadius: 3 },
  budgetLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  budgetLbl: { fontSize: 10, color: 'rgba(255,255,255,0.5)', fontWeight: '600' },

  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(10,5,30,0.7)', justifyContent: 'flex-end' },
  modalContent: { 
    borderTopLeftRadius: 28, borderTopRightRadius: 28, 
    borderTopWidth: 1, borderColor: 'rgba(255,255,255,0.18)',
    maxHeight: '88%', width: '100%'
  },
  modalHandle: { width: 36, height: 4, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 2, alignSelf: 'center', marginTop: 12, marginBottom: 18 },
  modalClose: { 
    position: 'absolute', top: 18, right: 22, width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.13)', borderColor: 'rgba(255,255,255,0.22)', borderWidth: 1,
    alignItems: 'center', justifyContent: 'center', zIndex: 10 
  },
  modalInner: { paddingHorizontal: 24, paddingBottom: 40 },
  modalEmoji: { fontSize: 54, alignSelf: 'flex-end', marginTop: -10 },
  modalTitle: { fontSize: 26, fontWeight: 'bold', color: '#fff', marginTop: -20 },
  modalSubtitle: { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
  modalSection: { marginTop: 24 },
  modalSectionTitle: { fontSize: 11, fontWeight: 'bold', letterSpacing: 2, color: '#FFD166', textTransform: 'uppercase', marginBottom: 12 },
  
  actionBtn: { paddingVertical: 12, borderRadius: 14, alignItems: 'center', borderWidth: 1 },
  actionBtnText: { fontWeight: 'bold', fontSize: 15 },
});
