import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

// ---------------- THEME & LOCATION ----------------
const Colors = {
  background: '#F7F5EE',
  surface: '#FFFFFF',
  surfaceMuted: '#F2EFE6',
  forestDark: '#17382B',
  forestMedium: '#234C3B',
  forestPill: '#264B3C',
  accentYellow: '#EAB338',
  accentGoldText: '#C89216',
  badgeGreenBg: '#EAF4EC',
  badgeGreenText: '#236B3B',
  textPrimary: '#1A241E',
  textSecondary: '#68736C',
  textMuted: '#8F9992',
  border: '#E5E1D5',
};

const SENAC_CANOAS_LOCATION = {
  name: 'Senac Canoas',
};

const DEMO_OWNED_RESTAURANT = {
  name: 'Restaurante Sabor Caseiro',
  category: 'Restaurante · Comida brasileira',
  address: 'R. Mathias Velho, 500 - Centro, Canoas - RS',
};

// ---------------- TYPES ----------------
interface ProductDTO {
  id: number;
  name: string;
  price: number;
  imageUrl?: string;
  notes?: string;
  description?: string;
  accentColor?: string;
}

interface BusinessDTO {
  id: number;
  userId?: number;
  name: string;
  category: string;
  address: string;
  openingHours?: string;
  rating: number;
  reviewCount: number;
  walkTimeMinutes: number;
  isOpen: boolean;
  imageUrl?: string;
  bannerColor?: string;
  products: ProductDTO[];
}

interface AIQueryResponse {
  summary: string;
  recommendedBusinesses: BusinessDTO[];
}

type TabKey = 'home' | 'manage' | 'saved' | 'profile';
type DeletionTarget =
  | { type: 'business'; id: number; name: string }
  | { type: 'product'; id: number; businessId: number; name: string };

// ---------------- API & FALLBACK DATA ----------------
const DEFAULT_BASE_URL =
  Platform.OS === 'android' ? 'http://10.0.2.2:8082/api' : 'http://localhost:8082/api';
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || DEFAULT_BASE_URL;
const CURRENT_USER_ID = Number(process.env.EXPO_PUBLIC_USER_ID || '1');

const FALLBACK_BUSINESSES: BusinessDTO[] = [
  {
    id: 1,
    name: 'Paladar Lanches & Café',
    category: 'Padaria · Lanches',
    address: 'R. Muck, 224 - Centro, Canoas - RS',
    rating: 4.9,
    reviewCount: 142,
    walkTimeMinutes: 3,
    isOpen: true,
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80',
    products: [
      { id: 101, name: 'Torrada Americana', price: 11.5, accentColor: '#EAB338' },
      { id: 102, name: 'Focaccia de Frango', price: 14.0, accentColor: '#98A886' },
      { id: 103, name: 'Café Gelado', price: 8.5, accentColor: '#C99E76' },
    ],
  },
  {
    id: 2,
    name: 'Papelaria Centro Canoas',
    category: 'Papelaria · Cópias',
    address: 'R. Tiradentes, 260 - Centro, Canoas - RS',
    rating: 4.8,
    reviewCount: 89,
    walkTimeMinutes: 5,
    isOpen: true,
    bannerColor: '#E07A5F',
    products: [
      { id: 201, name: 'Caderno Smart 10M', price: 24.9, accentColor: '#E07A5F' },
      { id: 202, name: 'Kit Canetas Gel', price: 16.5, accentColor: '#7A8B99' },
      { id: 203, name: 'Impressão Colorida', price: 2.0, accentColor: '#EAB338' },
    ],
  },
  {
    id: 3,
    name: 'Fruteira & Empório Mathias',
    category: 'Mercado · Lanches',
    address: 'R. Mathias Velho, 410 - Centro, Canoas - RS',
    rating: 4.7,
    reviewCount: 203,
    walkTimeMinutes: 4,
    isOpen: true,
    bannerColor: '#76946A',
    products: [
      { id: 301, name: 'Salada de Frutas', price: 9.0, accentColor: '#EAB338' },
      { id: 302, name: 'Mix de Castanhas', price: 12.5, accentColor: '#A87C64' },
      { id: 303, name: 'Suco Verde 400ml', price: 10.0, accentColor: '#76946A' },
    ],
  },
];

const STORE_TYPE_SYNONYMS = [
  ['padaria', 'panificadora', 'panificacao'],
  ['restaurante', 'lanchonete', 'bistro', 'pizzaria', 'hamburgueria', 'cantina', 'churrascaria'],
  ['farmacia', 'drogaria'],
  ['mercado', 'supermercado', 'mercearia', 'fruteira', 'emporio'],
  ['cafe', 'cafeteria'],
  ['papelaria', 'livraria', 'grafica', 'copiadora'],
  ['pet shop', 'petshop', 'veterinaria', 'veterinario'],
  ['academia', 'fitness', 'ginasio'],
  ['barbearia', 'salao', 'cabeleireiro', 'beleza'],
  ['roupa', 'vestuario', 'calcado', 'calcados'],
  ['acougue', 'frigorifico', 'carnes'],
  ['loja de conveniencia', 'conveniencia'],
];

function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function filterBusinessesBySearch(
  businesses: BusinessDTO[],
  keyword: string,
  location: string
): BusinessDTO[] {
  const normalizedKeyword = normalizeSearchText(keyword);
  const normalizedLocation = normalizeSearchText(location);

  return businesses.filter((business) => {
    const searchableDetails = normalizeSearchText([
      business.name,
      business.category,
      ...business.products.map((product) => `${product.name} ${product.notes ?? ''}`),
    ].join(' '));
    const keywordMatches =
      !normalizedKeyword ||
      searchableDetails.includes(normalizedKeyword) ||
      normalizedKeyword
        .split(' ')
        .some((word) => word.length > 2 && searchableDetails.includes(word)) ||
      STORE_TYPE_SYNONYMS.some(
        (synonyms) =>
          synonyms.some((synonym) => normalizedKeyword.includes(synonym)) &&
          synonyms.some((synonym) => searchableDetails.includes(synonym))
      );
    const address = normalizeSearchText(business.address);
    const locationWords = normalizedLocation.split(' ').filter((word) => word.length > 1);
    const locationMatches =
      !normalizedLocation ||
      address.includes(normalizedLocation) ||
      locationWords.every((word) => address.includes(word));

    return keywordMatches && locationMatches;
  });
}

async function fetchBusinesses(category?: string): Promise<BusinessDTO[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/businesses`);
    if (!res.ok) throw new Error('Backend unavailable');
    const rawBusinesses = await res.json() as Array<{
      id: number;
      userId?: number;
      name: string;
      category?: string;
      address?: string;
      openingHours?: string;
      imageUrl?: string;
    }>;

    const businesses = await Promise.all(rawBusinesses.map(async (business) => {
      const productsRes = await fetch(`${API_BASE_URL}/businesses/${business.id}/products`);
      const rawProducts = productsRes.ok ? await productsRes.json() as Array<{
        id: number;
        name: string;
        price?: number;
        imageUrl?: string;
        notes?: string;
        description?: string;
      }> : [];

      return {
        id: business.id,
        userId: business.userId,
        name: business.name,
        category: business.category || 'Comércio',
        address: business.address || 'Perto do Senac Canoas',
        openingHours: business.openingHours,
        rating: 4.8,
        reviewCount: 50,
        walkTimeMinutes: 5,
        isOpen: true,
        imageUrl: business.imageUrl,
        products: rawProducts.map((product, index) => ({
          id: product.id,
          name: product.name,
          price: Number(product.price ?? 0),
          imageUrl: product.imageUrl,
          notes: product.notes,
          description: product.description,
          accentColor: ['#EAB338', '#98A886', '#C99E76'][index % 3],
        })),
      } satisfies BusinessDTO;
    }));

    if (!category || category === 'all') return businesses;
    return businesses.filter((business) => {
      const haystack = [
        business.category,
        business.name,
        ...business.products.map((product) => product.name),
      ].join(' ').toLowerCase();
      if (category === 'lanches') {
        return /lanche|padaria|café|cafeteria|comida|lanchonete/.test(haystack);
      }
      if (category === 'papelaria') return haystack.includes('papel') || haystack.includes('caderno');
      if (category === 'mercado') return /mercado|empório|fruta|hortifruti/.test(haystack);
      return haystack.includes(category.toLowerCase());
    });
  } catch {
    if (!category || category === 'all') return FALLBACK_BUSINESSES;
    return FALLBACK_BUSINESSES.filter((b) =>
      b.category.toLowerCase().includes(category.toLowerCase())
    );
  }
}

async function queryAIProducts(prompt: string, originLocation: string): Promise<AIQueryResponse> {
  try {
    const res = await fetch(`${API_BASE_URL}/ai/search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: prompt,
        originLocation,
      }),
    });
    if (!res.ok) throw new Error('AI unavailable');
    return await res.json();
  } catch {
    const q = prompt.toLowerCase();
    const scored = FALLBACK_BUSINESSES.map((biz) => {
      const matchingProducts = biz.products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          biz.category.toLowerCase().includes(q) ||
          (q.includes('lanche') && biz.category.toLowerCase().includes('lanches')) ||
          (q.includes('barato') && p.price <= 15) ||
          (q.includes('caderno') && biz.category.toLowerCase().includes('papelaria'))
      );
      return {
        ...biz,
        products: matchingProducts.length > 0 ? matchingProducts : biz.products,
        _score: matchingProducts.length,
      };
    }).filter((b) => b._score > 0 || q.trim() === '');

    const results = scored.length > 0 ? scored : FALLBACK_BUSINESSES;
    return {
      summary: `IA encontrou ${results.length} comércios perto de ${originLocation} para "${prompt}".`,
      recommendedBusinesses: results,
    };
  }
}

async function chooseImage(
  onSelected: (imageDataUrl: string) => void,
  onError: (message: string) => void
) {
  try {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      onError('Permita o acesso às fotos para selecionar uma imagem.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.6,
      base64: true,
    });
    if (result.canceled) return;

    const asset = result.assets[0];
    if (!asset.base64) {
      onError('Não foi possível ler a imagem selecionada. Tente outra imagem.');
      return;
    }
    if ((asset.fileSize ?? 0) > 4 * 1024 * 1024 || asset.base64.length > 5_500_000) {
      onError('A imagem deve ter até 4 MB. Selecione uma imagem menor.');
      return;
    }

    onSelected(`data:${asset.mimeType || 'image/jpeg'};base64,${asset.base64}`);
  } catch (error) {
    onError(error instanceof Error ? error.message : 'Não foi possível selecionar a imagem.');
  }
}

function ImageField({
  label,
  value,
  onChange,
  onError,
}: {
  label: string;
  value: string;
  onChange: (imageUrl: string) => void;
  onError: (message: string) => void;
}) {
  return (
    <View style={styles.formGroup}>
      <Text style={styles.formLabel}>{label}</Text>
      <View style={styles.imageField}>
        {value ? (
          <Image source={{ uri: value }} style={styles.imagePreview} />
        ) : (
          <View style={styles.imageEmpty}>
            <Ionicons name="image-outline" size={24} color={Colors.textMuted} />
          </View>
        )}
        <View style={styles.imageActions}>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => void chooseImage(onChange, onError)}
          >
            <Ionicons name="images-outline" size={16} color={Colors.forestDark} />
            <Text style={styles.secondaryButtonText}>Selecionar imagem</Text>
          </TouchableOpacity>
          <TextInput
            style={styles.formInput}
            value={value.startsWith('data:') ? '' : value}
            onChangeText={onChange}
            placeholder="Ou cole uma URL de imagem"
            placeholderTextColor={Colors.textMuted}
            autoCapitalize="none"
          />
          {value ? (
            <TouchableOpacity onPress={() => onChange('')}>
              <Text style={styles.removeImageText}>Remover imagem</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </View>
  );
}

async function apiRequest<T>(path: string, init: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, init);
  const body = await response.text();
  if (!response.ok) {
    throw new Error(body || `Falha na API (${response.status}).`);
  }
  return (body ? JSON.parse(body) : undefined) as T;
}

// ---------------- MAIN APP ----------------
export default function App() {
  const [businesses, setBusinesses] = useState<BusinessDTO[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [searchText, setSearchText] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  const [isSearchingAI, setIsSearchingAI] = useState(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [selectedBusinessId, setSelectedBusinessId] = useState<number | null>(null);
  const [viewingBusinessId, setViewingBusinessId] = useState<number | null>(null);
  const [storeDraft, setStoreDraft] = useState({
    name: '',
    category: '',
    address: '',
    openingHours: '',
    imageUrl: '',
  });
  const [productDraft, setProductDraft] = useState({
    name: '',
    price: '',
    notes: '',
    description: '',
    imageUrl: '',
  });
  const [editingProductId, setEditingProductId] = useState<number | null>(null);
  const [isSavingStore, setIsSavingStore] = useState(false);
  const [isSavingProduct, setIsSavingProduct] = useState(false);
  const [deletionTarget, setDeletionTarget] = useState<DeletionTarget | null>(null);
  const [isDeletingItem, setIsDeletingItem] = useState(false);
  const [isGeneratingDescription, setIsGeneratingDescription] = useState(false);
  const [managementMessage, setManagementMessage] = useState<string | null>(null);
  const [managementError, setManagementError] = useState<string | null>(null);
  const [appError, setAppError] = useState<string | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register' | null>(null);
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' });
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);

  useEffect(() => {
    loadBusinesses();
  }, [selectedCategory]);

  const loadBusinesses = async (category = selectedCategory) => {
    setAiSummary(null);
    const data = await fetchBusinesses(category);
    setBusinesses(data);
  };

  const handleAISearch = async (queryText?: string) => {
    const q = (queryText ?? searchText).trim();
    const location = searchLocation.trim();
    if (!q && !location) return;
    setIsSearchingAI(true);
    setAppError(null);
    try {
      const originLocation =
        location || 'Senac Canoas - R. Mathias Velho, 255, Canoas - RS';
      const response = await queryAIProducts(q || 'comércios', originLocation);
      const results = filterBusinessesBySearch(
        response.recommendedBusinesses,
        q,
        location
      );
      setBusinesses(results);
      setAiSummary(
        results.length > 0
          ? `${results.length} comércio(s) encontrado(s) para "${q || 'comércios'}"${
              location ? ` em ${location}` : ' perto do Senac Canoas'
            }.`
          : `Nenhum comércio encontrado para "${q || 'comércios'}"${
              location ? ` em ${location}` : ''
            }. Tente outro termo ou local.`
      );
    } catch (error) {
      setAppError(error instanceof Error ? error.message : 'Falha ao pesquisar.');
    } finally {
      setIsSearchingAI(false);
    }
  };

  const startNewStore = () => {
    setSelectedBusinessId(null);
    setStoreDraft({
      name: '',
      category: '',
      address: '',
      openingHours: '',
      imageUrl: '',
    });
    setProductDraft({ name: '', price: '', notes: '', description: '', imageUrl: '' });
    setEditingProductId(null);
    setManagementMessage(null);
    setManagementError(null);
  };

  const startEditingStore = (business: BusinessDTO) => {
    if (business.userId !== CURRENT_USER_ID) {
      setManagementError('Você só pode editar estabelecimentos vinculados ao seu usuário.');
      return;
    }
    setSelectedBusinessId(business.id);
    setStoreDraft({
      name: business.name,
      category: business.category,
      address: business.address,
      openingHours: business.openingHours ?? '',
      imageUrl: business.imageUrl ?? '',
    });
    setProductDraft({ name: '', price: '', notes: '', description: '', imageUrl: '' });
    setEditingProductId(null);
    setManagementMessage(null);
    setManagementError(null);
  };

  const saveStore = async () => {
    if (!storeDraft.name.trim()) {
      setManagementError('Informe o nome do estabelecimento.');
      return;
    }
    if (!Number.isInteger(CURRENT_USER_ID) || CURRENT_USER_ID < 1) {
      setManagementError('Configure um EXPO_PUBLIC_USER_ID válido para salvar estabelecimentos.');
      return;
    }
    if (
      selectedBusinessId !== null &&
      businesses.find((business) => business.id === selectedBusinessId)?.userId !== CURRENT_USER_ID
    ) {
      setManagementError('Você só pode editar estabelecimentos vinculados ao seu usuário.');
      return;
    }

    setIsSavingStore(true);
    setManagementError(null);
    setManagementMessage(null);
    try {
      const payload = {
        userId: CURRENT_USER_ID,
        name: storeDraft.name.trim(),
        category: storeDraft.category.trim(),
        address: storeDraft.address.trim(),
        openingHours: storeDraft.openingHours.trim(),
        imageUrl: storeDraft.imageUrl || null,
      };
      const saved = await apiRequest<{ id: number }>(
        selectedBusinessId === null ? '/businesses' : `/businesses/${selectedBusinessId}`,
        {
          method: selectedBusinessId === null ? 'POST' : 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );
      setSelectedBusinessId(saved.id);
      await loadBusinesses('all');
      setManagementMessage('Estabelecimento salvo.');
    } catch (error) {
      setManagementError(error instanceof Error ? error.message : 'Falha ao salvar estabelecimento.');
    } finally {
      setIsSavingStore(false);
    }
  };

  const saveProduct = async () => {
    if (selectedBusinessId === null) {
      setManagementError('Salve ou selecione um estabelecimento antes de adicionar produtos.');
      return;
    }
    if (businesses.find((business) => business.id === selectedBusinessId)?.userId !== CURRENT_USER_ID) {
      setManagementError('Você só pode gerenciar produtos das suas lojas.');
      return;
    }
    const price = Number(productDraft.price.replace(',', '.'));
    if (!productDraft.name.trim() || !Number.isFinite(price) || price < 0) {
      setManagementError('Informe o nome do produto e um preço válido.');
      return;
    }

    setIsSavingProduct(true);
    setManagementError(null);
    setManagementMessage(null);
    try {
      const payload = {
        name: productDraft.name.trim(),
        price,
        notes: productDraft.notes.trim(),
        description: productDraft.description.trim(),
        imageUrl: productDraft.imageUrl || null,
        businessId: selectedBusinessId,
      };
      await apiRequest(
        editingProductId === null ? '/products' : `/products/${editingProductId}`,
        {
          method: editingProductId === null ? 'POST' : 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );
      await loadBusinesses('all');
      setProductDraft({ name: '', price: '', notes: '', description: '', imageUrl: '' });
      setEditingProductId(null);
      setManagementMessage('Produto salvo.');
    } catch (error) {
      setManagementError(error instanceof Error ? error.message : 'Falha ao salvar produto.');
    } finally {
      setIsSavingProduct(false);
    }
  };

  const deleteManagedItem = async () => {
    if (!deletionTarget) return;

    const businessId =
      deletionTarget.type === 'business' ? deletionTarget.id : deletionTarget.businessId;
    const business = businesses.find((item) => item.id === businessId);
    if (!business || business.userId !== CURRENT_USER_ID) {
      setManagementError('Você só pode excluir itens vinculados às suas lojas.');
      setDeletionTarget(null);
      return;
    }
    if (deletionTarget.type === 'business' && business.products.length > 0) {
      setManagementError('Exclua os produtos desta loja antes de remover o estabelecimento.');
      setDeletionTarget(null);
      return;
    }
    if (
      deletionTarget.type === 'product' &&
      !business.products.some((product) => product.id === deletionTarget.id)
    ) {
      setManagementError('Este produto não pertence à loja selecionada.');
      setDeletionTarget(null);
      return;
    }

    setIsDeletingItem(true);
    setManagementError(null);
    setManagementMessage(null);
    try {
      const path =
        deletionTarget.type === 'business'
          ? `/businesses/${deletionTarget.id}`
          : `/products/${deletionTarget.id}`;
      await apiRequest<void>(path, { method: 'DELETE' });

      if (deletionTarget.type === 'business') {
        if (selectedBusinessId === deletionTarget.id) {
          setSelectedBusinessId(null);
          setStoreDraft({ name: '', category: '', address: '', openingHours: '', imageUrl: '' });
          setProductDraft({ name: '', price: '', notes: '', description: '', imageUrl: '' });
          setEditingProductId(null);
        }
        if (viewingBusinessId === deletionTarget.id) setViewingBusinessId(null);
      } else if (editingProductId === deletionTarget.id) {
        setEditingProductId(null);
        setProductDraft({ name: '', price: '', notes: '', description: '', imageUrl: '' });
      }

      await loadBusinesses('all');
      setManagementMessage(
        deletionTarget.type === 'business' ? 'Estabelecimento excluído.' : 'Produto excluído.'
      );
      setDeletionTarget(null);
    } catch (error) {
      setManagementError(error instanceof Error ? error.message : 'Falha ao excluir item.');
      setDeletionTarget(null);
    } finally {
      setIsDeletingItem(false);
    }
  };

  const generateProductDescription = async () => {
    const name = productDraft.name.trim();
    if (!name) {
      setManagementError('Informe o nome do produto para gerar a descrição.');
      return;
    }

    let price: number | null = null;
    if (productDraft.price.trim()) {
      price = Number(productDraft.price.replace(',', '.'));
      if (!Number.isFinite(price) || price < 0) {
        setManagementError('Informe um preço válido ou deixe o campo vazio.');
        return;
      }
    }

    setIsGeneratingDescription(true);
    setManagementError(null);
    setManagementMessage(null);
    try {
      const result = await apiRequest<{ description: string }>('/ai/generate-description', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          price,
          notes: productDraft.notes.trim() || null,
          imageBase64: productDraft.imageUrl.startsWith('data:')
            ? productDraft.imageUrl.slice(productDraft.imageUrl.indexOf(',') + 1)
            : null,
        }),
      });
      setProductDraft((draft) => ({ ...draft, description: result.description }));
      setManagementMessage('Descrição gerada. Revise ou edite antes de salvar.');
    } catch (error) {
      setManagementError(error instanceof Error ? error.message : 'Falha ao gerar descrição.');
    } finally {
      setIsGeneratingDescription(false);
    }
  };

  const startEditingProduct = (product: ProductDTO) => {
    setEditingProductId(product.id);
    setProductDraft({
      name: product.name,
      price: String(product.price),
      notes: product.notes ?? '',
      description: product.description ?? '',
      imageUrl: product.imageUrl ?? '',
    });
    setManagementError(null);
    setManagementMessage(null);
  };

  const toggleSave = (id: number) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const displayedBusinesses =
    activeTab === 'saved'
      ? businesses.filter((b) => savedIds.includes(b.id))
      : businesses;

  const managingBusiness = businesses.find((business) => business.id === selectedBusinessId);
  const viewingBusiness = businesses.find((business) => business.id === viewingBusinessId);
  const ownedBusinesses = businesses.filter((business) => business.userId === CURRENT_USER_ID);

  const categories = [
    { id: 'all', label: 'Todos perto', icon: 'compass-outline' as const },
    { id: 'lanches', label: 'Comida & café', icon: 'cafe-outline' as const },
    { id: 'papelaria', label: 'Papelaria', icon: 'book-outline' as const },
    { id: 'mercado', label: 'Mercado', icon: 'basket-outline' as const },
  ];

  const studentPrompts = [
    'Lanche rápido até R$ 15',
    'Caderno e canetas',
    'Café antes da aula',
    'Farmácia',
    'Restaurante',
    'Pizzaria',
    'Pet shop',
    'Academia',
    'Barbearia',
    'Açougue',
  ];

  return (
    <SafeAreaView style={styles.outerWrapper}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.appContainer}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.schoolBadge}>
              <Ionicons name="school" size={18} color={Colors.forestDark} />
            </View>
            <View>
              <Text style={styles.discoverLabel}>
                {activeTab === 'manage'
                  ? 'PAINEL DO COMÉRCIO'
                  : activeTab === 'profile'
                    ? 'SUA CONTA'
                    : 'DESCOBRIR PERTO DE'}
              </Text>
              <View style={styles.locationRow}>
                <Text style={styles.locationTitle}>{SENAC_CANOAS_LOCATION.name}</Text>
              </View>
            </View>
          </View>
        </View>

        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
          {activeTab === 'manage' ? (
            <View style={styles.manageScreen}>
              <View style={styles.manageHeader}>
                <View>
                  <Text style={styles.eyebrow}>ÁREA DO LOJISTA</Text>
                  <Text style={styles.sectionTitle}>Lojas e produtos</Text>
                </View>
                <TouchableOpacity style={styles.primaryButton} onPress={startNewStore}>
                  <Ionicons name="add" size={18} color="#FFFFFF" />
                  <Text style={styles.primaryButtonText}>Nova loja</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.storeList}>
                {ownedBusinesses.map((business) => (
                  <View
                    key={business.id}
                    style={[
                      styles.storeListItem,
                      selectedBusinessId === business.id && styles.storeListItemActive,
                    ]}
                  >
                    <TouchableOpacity
                      style={styles.storeListMain}
                      onPress={() => startEditingStore(business)}
                    >
                      {business.imageUrl ? (
                        <Image source={{ uri: business.imageUrl }} style={styles.storeListImage} />
                      ) : (
                        <View style={styles.storeListImagePlaceholder}>
                          <Ionicons name="storefront-outline" size={20} color={Colors.forestDark} />
                        </View>
                      )}
                      <View style={styles.storeListText}>
                        <Text style={styles.storeListName} numberOfLines={1}>{business.name}</Text>
                        <Text style={styles.storeListMeta} numberOfLines={1}>
                          {business.category} · {business.products.length} produto(s)
                        </Text>
                      </View>
                      <Ionicons name="create-outline" size={18} color={Colors.forestDark} />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.deleteIconButton}
                      accessibilityRole="button"
                      accessibilityLabel={`Excluir ${business.name}`}
                      onPress={() =>
                        setDeletionTarget({
                          type: 'business',
                          id: business.id,
                          name: business.name,
                        })
                      }
                    >
                      <Ionicons name="trash-outline" size={18} color="#A33B32" />
                    </TouchableOpacity>
                  </View>
                ))}
                {ownedBusinesses.length === 0 ? (
                  <Text style={styles.emptyProducts}>
                    Você ainda não cadastrou lojas com o usuário {CURRENT_USER_ID}.
                  </Text>
                ) : null}
              </View>

              <View style={styles.formCard}>
                <Text style={styles.formTitle}>
                  {selectedBusinessId === null ? 'Cadastrar estabelecimento' : 'Editar estabelecimento'}
                </Text>
                <Text style={styles.ownerNote}>
                  Esta loja será vinculada ao usuário {CURRENT_USER_ID}.
                </Text>
                <View style={styles.formGroup}>
                  <Text style={styles.formLabel}>Nome da loja</Text>
                  <TextInput
                    style={styles.formInput}
                    value={storeDraft.name}
                    onChangeText={(name) => setStoreDraft((draft) => ({ ...draft, name }))}
                    placeholder="Nome do estabelecimento"
                  />
                </View>
                <View style={styles.formGroup}>
                  <Text style={styles.formLabel}>Categoria</Text>
                  <TextInput
                    style={styles.formInput}
                    value={storeDraft.category}
                    onChangeText={(category) => setStoreDraft((draft) => ({ ...draft, category }))}
                    placeholder="Ex.: Padaria, Papelaria"
                  />
                </View>
                <View style={styles.formGroup}>
                  <Text style={styles.formLabel}>Endereço</Text>
                  <TextInput
                    style={styles.formInput}
                    value={storeDraft.address}
                    onChangeText={(address) => setStoreDraft((draft) => ({ ...draft, address }))}
                    placeholder="Endereço da loja"
                  />
                </View>
                <View style={styles.formGroup}>
                  <Text style={styles.formLabel}>Horário de funcionamento</Text>
                  <TextInput
                    style={styles.formInput}
                    value={storeDraft.openingHours}
                    onChangeText={(openingHours) => setStoreDraft((draft) => ({ ...draft, openingHours }))}
                    placeholder="Ex.: Seg-Sex, 08:00-18:00"
                  />
                </View>
                <ImageField
                  label="Imagem da loja"
                  value={storeDraft.imageUrl}
                  onChange={(imageUrl) => setStoreDraft((draft) => ({ ...draft, imageUrl }))}
                  onError={setManagementError}
                />
                <TouchableOpacity
                  style={[styles.primaryButton, styles.saveButton]}
                  onPress={() => void saveStore()}
                  disabled={isSavingStore}
                >
                  {isSavingStore ? (
                    <ActivityIndicator size="small" color="#FFFFFF" />
                  ) : (
                    <Text style={styles.primaryButtonText}>Salvar estabelecimento</Text>
                  )}
                </TouchableOpacity>
              </View>

              {selectedBusinessId !== null ? (
                <View style={styles.formCard}>
                  <Text style={styles.formTitle}>Produtos da loja</Text>
                  {managingBusiness?.products.map((product) => (
                    <View
                      key={product.id}
                      style={styles.productEditRow}
                    >
                      <TouchableOpacity
                        style={styles.productEditMain}
                        onPress={() => startEditingProduct(product)}
                      >
                        {product.imageUrl ? (
                          <Image source={{ uri: product.imageUrl }} style={styles.productEditImage} />
                        ) : (
                          <View style={styles.productEditImagePlaceholder}>
                            <Ionicons name="image-outline" size={18} color={Colors.textMuted} />
                          </View>
                        )}
                        <View style={styles.storeListText}>
                          <Text style={styles.storeListName} numberOfLines={1}>{product.name}</Text>
                          <Text style={styles.storeListMeta}>
                            R$ {product.price.toFixed(2).replace('.', ',')}
                          </Text>
                        </View>
                        <Ionicons name="create-outline" size={18} color={Colors.forestDark} />
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.deleteIconButton}
                        accessibilityRole="button"
                        accessibilityLabel={`Excluir ${product.name}`}
                        onPress={() =>
                          setDeletionTarget({
                            type: 'product',
                            id: product.id,
                            businessId: selectedBusinessId!,
                            name: product.name,
                          })
                        }
                      >
                        <Ionicons name="trash-outline" size={18} color="#A33B32" />
                      </TouchableOpacity>
                    </View>
                  ))}
                  {managingBusiness?.products.length === 0 ? (
                    <Text style={styles.emptyProducts}>Ainda não há produtos nesta loja.</Text>
                  ) : null}

                  <Text style={styles.formSubtitle}>
                    {editingProductId === null ? 'Adicionar produto' : 'Editar produto'}
                  </Text>
                  <View style={styles.formGroup}>
                    <Text style={styles.formLabel}>Nome do produto</Text>
                    <TextInput
                      style={styles.formInput}
                      value={productDraft.name}
                      onChangeText={(name) => setProductDraft((draft) => ({ ...draft, name }))}
                      placeholder="Nome do produto"
                    />
                  </View>
                  <View style={styles.formGroup}>
                    <Text style={styles.formLabel}>Preço (R$)</Text>
                    <TextInput
                      style={styles.formInput}
                      value={productDraft.price}
                      onChangeText={(price) => setProductDraft((draft) => ({ ...draft, price }))}
                      placeholder="0,00"
                      keyboardType="decimal-pad"
                    />
                  </View>
                  <View style={styles.formGroup}>
                    <Text style={styles.formLabel}>Ingredientes ou detalhes</Text>
                    <TextInput
                      style={[styles.formInput, styles.multilineInput]}
                      value={productDraft.notes}
                      onChangeText={(notes) => setProductDraft((draft) => ({ ...draft, notes }))}
                      placeholder="Ingredientes, materiais ou outras informações"
                      multiline
                    />
                  </View>
                  <View style={styles.formGroup}>
                    <Text style={styles.formLabel}>Descrição do produto</Text>
                    <TextInput
                      style={[styles.formInput, styles.multilineInput]}
                      value={productDraft.description}
                      onChangeText={(description) =>
                        setProductDraft((draft) => ({ ...draft, description }))
                      }
                      placeholder="Escreva ou gere uma descrição para o produto"
                      multiline
                    />
                    <TouchableOpacity
                      style={styles.secondaryButton}
                      onPress={() => void generateProductDescription()}
                      disabled={isGeneratingDescription || isSavingProduct}
                    >
                      {isGeneratingDescription ? (
                        <ActivityIndicator size="small" color={Colors.forestDark} />
                      ) : (
                        <Ionicons name="sparkles-outline" size={16} color={Colors.forestDark} />
                      )}
                      <Text style={styles.secondaryButtonText}>
                        {isGeneratingDescription ? 'Gerando descrição...' : 'Gerar descrição com IA'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <ImageField
                    label="Imagem do produto"
                    value={productDraft.imageUrl}
                    onChange={(imageUrl) => setProductDraft((draft) => ({ ...draft, imageUrl }))}
                    onError={setManagementError}
                  />
                  <View style={styles.formButtonRow}>
                    {editingProductId !== null ? (
                      <TouchableOpacity
                        style={styles.secondaryButton}
                        onPress={() => {
                          setEditingProductId(null);
                          setProductDraft({
                            name: '',
                            price: '',
                            notes: '',
                            description: '',
                            imageUrl: '',
                          });
                        }}
                      >
                        <Text style={styles.secondaryButtonText}>Cancelar edição</Text>
                      </TouchableOpacity>
                    ) : null}
                    <TouchableOpacity
                      style={[styles.primaryButton, styles.saveButton]}
                      onPress={() => void saveProduct()}
                      disabled={isSavingProduct}
                    >
                      {isSavingProduct ? (
                        <ActivityIndicator size="small" color="#FFFFFF" />
                      ) : (
                        <Text style={styles.primaryButtonText}>
                          {editingProductId === null ? 'Adicionar produto' : 'Salvar produto'}
                        </Text>
                      )}
                    </TouchableOpacity>
                  </View>
                </View>
              ) : null}

              {managementError ? <Text style={styles.errorMessage}>{managementError}</Text> : null}
              {managementMessage ? <Text style={styles.successMessage}>{managementMessage}</Text> : null}
            </View>
          ) : activeTab === 'profile' ? (
            <View style={styles.profileScreen}>
              {signedInEmail !== null ? (
                <>
                  <View style={styles.profileHero}>
                    <Ionicons name="person-circle-outline" size={54} color={Colors.forestDark} />
                    <Text style={styles.profileTitle}>Seu perfil</Text>
                    <Text style={styles.profileDescription}>
                      Confira os dados da sua conta e do seu restaurante.
                    </Text>
                  </View>
                  <View style={styles.formCard}>
                    <Text style={styles.formLabel}>E-mail</Text>
                    <Text style={styles.profileEmail}>{signedInEmail}</Text>
                    <View style={styles.profileRestaurant}>
                      <Ionicons name="restaurant-outline" size={24} color={Colors.forestDark} />
                      <View style={styles.profileRestaurantDetails}>
                        <Text style={styles.formLabel}>Restaurante que você possui</Text>
                        <Text style={styles.profileRestaurantName}>
                          {DEMO_OWNED_RESTAURANT.name}
                        </Text>
                        <Text style={styles.profileDescription}>
                          {DEMO_OWNED_RESTAURANT.category}
                        </Text>
                        <Text style={styles.profileDescription}>
                          {DEMO_OWNED_RESTAURANT.address}
                        </Text>
                      </View>
                    </View>
                    <TouchableOpacity
                      style={[styles.secondaryButton, styles.profileLogoutButton]}
                      onPress={() => setSignedInEmail(null)}
                    >
                      <Text style={styles.secondaryButtonText}>Sair</Text>
                    </TouchableOpacity>
                  </View>
                </>
              ) : authMode === null ? (
                <>
                  <View style={styles.profileHero}>
                    <Ionicons name="person-circle-outline" size={54} color={Colors.forestDark} />
                    <Text style={styles.profileTitle}>Sua conta</Text>
                    <Text style={styles.profileDescription}>
                      Entre ou crie uma conta para continuar.
                    </Text>
                  </View>
                  <View style={styles.formCard}>
                    <View style={styles.authButtons}>
                      <TouchableOpacity
                        style={styles.primaryButton}
                        onPress={() => {
                          setAuthMode('login');
                          setAuthMessage(null);
                        }}
                      >
                        <Text style={styles.primaryButtonText}>Entrar</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.secondaryButton}
                        onPress={() => {
                          setAuthMode('register');
                          setAuthMessage(null);
                        }}
                      >
                        <Text style={styles.secondaryButtonText}>Criar conta</Text>
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.authNotice}>
                      Login e cadastro são apenas uma demonstração visual e ainda não estão conectados ao backend.
                    </Text>
                  </View>
                </>
              ) : (
                <View style={styles.formCard}>
                  <TouchableOpacity
                    style={styles.authBackButton}
                    onPress={() => {
                      setAuthMode(null);
                      setAuthMessage(null);
                    }}
                  >
                    <Ionicons name="arrow-back" size={18} color={Colors.forestDark} />
                    <Text style={styles.secondaryButtonText}>Voltar</Text>
                  </TouchableOpacity>
                  <Text style={styles.formTitle}>
                    {authMode === 'login' ? 'Entrar na conta' : 'Criar conta'}
                  </Text>
                  {authMode === 'register' ? (
                    <View style={styles.formGroup}>
                      <Text style={styles.formLabel}>Nome</Text>
                      <TextInput
                        style={styles.formInput}
                        value={authForm.name}
                        onChangeText={(name) => setAuthForm((form) => ({ ...form, name }))}
                        placeholder="Seu nome"
                        autoCapitalize="words"
                      />
                    </View>
                  ) : null}
                  <View style={styles.formGroup}>
                    <Text style={styles.formLabel}>E-mail</Text>
                    <TextInput
                      style={styles.formInput}
                      value={authForm.email}
                      onChangeText={(email) => setAuthForm((form) => ({ ...form, email }))}
                      placeholder="voce@exemplo.com"
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                  </View>
                  <View style={styles.formGroup}>
                    <Text style={styles.formLabel}>Senha</Text>
                    <TextInput
                      style={styles.formInput}
                      value={authForm.password}
                      onChangeText={(password) => setAuthForm((form) => ({ ...form, password }))}
                      placeholder="Digite sua senha"
                      secureTextEntry
                      autoCapitalize="none"
                    />
                  </View>
                  <Text style={styles.authNotice}>
                    Esta tela é somente visual. Nenhum dado será enviado ou salvo.
                  </Text>
                  <TouchableOpacity
                    style={[styles.primaryButton, styles.authSubmitButton]}
                    onPress={() => {
                      if (authMode === 'login') {
                        setSignedInEmail(authForm.email.trim());
                        setAuthMode(null);
                        setAuthMessage(null);
                      } else {
                        setAuthMessage('A autenticação ainda não está conectada ao backend.');
                      }
                    }}
                  >
                    <Text style={styles.primaryButtonText}>
                      {authMode === 'login' ? 'Entrar' : 'Criar conta'}
                    </Text>
                  </TouchableOpacity>
                  {authMessage ? <Text style={styles.authNotice}>{authMessage}</Text> : null}
                  <TouchableOpacity
                    style={styles.authSwitchButton}
                    onPress={() => {
                      setAuthMode(authMode === 'login' ? 'register' : 'login');
                      setAuthMessage(null);
                    }}
                  >
                    <Text style={styles.authSwitchText}>
                      {authMode === 'login'
                        ? 'Ainda não tem uma conta? Criar conta'
                        : 'Já tem uma conta? Entrar'}
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ) : (
            <>
          {appError ? <Text style={styles.errorMessage}>{appError}</Text> : null}
          {activeTab === 'home' && (
            <View style={styles.aiCard}>
              <View style={styles.bgCircle} />
              <View style={styles.bgYellowCircle} />

              <View style={styles.aiTagRow}>
                <Ionicons name="sparkles" size={13} color={Colors.accentYellow} />
                <Text style={styles.aiTagText}>SENAC CANOAS AI</Text>
              </View>

              <Text style={styles.aiHeadline}>O que você precisa perto da escola hoje?</Text>
              <Text style={styles.aiSub}>
                Busque produtos ou tipos de comércio e informe a região desejada.
              </Text>

              <View style={styles.searchBar}>
                <Ionicons name="search" size={18} color={Colors.textSecondary} />
                <TextInput
                  style={styles.input}
                  placeholder="Produto ou comércio: padaria, farmácia..."
                  placeholderTextColor={Colors.textMuted}
                  value={searchText}
                  onChangeText={setSearchText}
                  onSubmitEditing={() => handleAISearch()}
                  returnKeyType="search"
                />
                <TouchableOpacity
                  style={styles.submitBtn}
                  onPress={() => handleAISearch()}
                  disabled={isSearchingAI}
                >
                  {isSearchingAI ? (
                    <ActivityIndicator size="small" color={Colors.forestDark} />
                  ) : (
                    <Ionicons name="arrow-forward" size={18} color={Colors.forestDark} />
                  )}
                </TouchableOpacity>
              </View>
              <View style={[styles.searchBar, styles.searchLocationBar]}>
                <Ionicons name="location-outline" size={18} color={Colors.textSecondary} />
                <TextInput
                  style={styles.input}
                  placeholder="Bairro, cidade ou endereço (ex: Centro, Canoas)"
                  placeholderTextColor={Colors.textMuted}
                  value={searchLocation}
                  onChangeText={setSearchLocation}
                  onSubmitEditing={() => handleAISearch()}
                  returnKeyType="search"
                  accessibilityLabel="Localização para a busca"
                />
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.chipsRow}
              >
                {studentPrompts.map((chip) => (
                  <TouchableOpacity
                    key={chip}
                    style={styles.chip}
                    onPress={() => {
                      setSearchText(chip);
                      handleAISearch(chip);
                    }}
                  >
                    <Text style={styles.chipText}>{chip}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              {aiSummary ? (
                <View style={styles.aiBanner}>
                  <Text style={styles.aiBannerText}>{aiSummary}</Text>
                  <TouchableOpacity onPress={() => void loadBusinesses()}>
                    <Text style={styles.clearBtnText}>Limpar</Text>
                  </TouchableOpacity>
                </View>
              ) : null}
            </View>
          )}

          {/* Section Title */}
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.eyebrow}>AO REDOR DO SENAC CANOAS</Text>
              <Text style={styles.sectionTitle}>
                {activeTab === 'saved' ? 'Comércios salvos' : 'Destaques perto da escola'}
              </Text>
            </View>
            <Text style={styles.sectionMeta}>{displayedBusinesses.length} locais · 10 min</Text>
          </View>

          {/* Category Pills */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.pillsRow}
          >
            {categories.map((cat) => {
              const active = cat.id === selectedCategory;
              return (
                <TouchableOpacity
                  key={cat.id}
                  style={[styles.pill, active && styles.pillActive]}
                  onPress={() => setSelectedCategory(cat.id)}
                >
                  <Ionicons
                    name={cat.icon}
                    size={15}
                    color={active ? '#FFFFFF' : Colors.textPrimary}
                  />
                  <Text style={[styles.pillText, active && styles.pillTextActive]}>
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Business Cards */}
          {displayedBusinesses.map((biz) => {
            const isSaved = savedIds.includes(biz.id);
            return (
              <View key={biz.id} style={styles.bizCard}>
                <TouchableOpacity
                  style={styles.mediaBox}
                  activeOpacity={0.9}
                  accessibilityRole="button"
                  accessibilityLabel={`Ver detalhes de ${biz.name}`}
                  onPress={() => setViewingBusinessId(biz.id)}
                >
                  {biz.imageUrl ? (
                    <Image source={{ uri: biz.imageUrl }} style={styles.bannerImg} />
                  ) : (
                    <View
                      style={[
                        styles.bannerPlaceholder,
                        { backgroundColor: biz.bannerColor || '#76946A' },
                      ]}
                    >
                      <Ionicons
                        name="storefront-outline"
                        size={42}
                        color="rgba(255,255,255,0.85)"
                      />
                    </View>
                  )}
                  <View style={styles.openBadge}>
                    <Text style={styles.openText}>
                      {biz.isOpen ? 'Aberto agora' : 'Fechado'}
                    </Text>
                  </View>
                </TouchableOpacity>

                <View style={styles.bizBody}>
                  <View style={styles.bizTopRow}>
                    <TouchableOpacity
                      style={styles.bizTitleCol}
                      activeOpacity={0.75}
                      accessibilityRole="button"
                      accessibilityLabel={`Ver detalhes de ${biz.name}`}
                      onPress={() => setViewingBusinessId(biz.id)}
                    >
                      <View style={styles.ratingRow}>
                        <Text style={styles.bizName} numberOfLines={1}>
                          {biz.name}
                        </Text>
                        <Ionicons name="star" size={14} color={Colors.accentYellow} />
                        <Text style={styles.ratingNum}>{biz.rating.toFixed(1)}</Text>
                        <Text style={styles.reviewNum}>({biz.reviewCount})</Text>
                      </View>
                      <Text style={styles.bizMeta}>
                        {biz.category}
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.bookmarkBtn}
                      onPress={() => toggleSave(biz.id)}
                    >
                      <Ionicons
                        name={isSaved ? 'bookmark' : 'bookmark-outline'}
                        size={18}
                        color={isSaved ? Colors.forestDark : Colors.textSecondary}
                      />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.productsHeader}>
                    <View style={styles.productsLabelRow}>
                      <Ionicons name="sparkles" size={12} color={Colors.accentYellow} />
                      <Text style={styles.productsLabel}>PRODUTOS EM DESTAQUE (IA)</Text>
                    </View>
                    <TouchableOpacity
                      style={styles.viewStoreButton}
                      onPress={() => setViewingBusinessId(biz.id)}
                    >
                      <Text style={styles.viewStoreText}>Ver loja</Text>
                      <Ionicons name="chevron-forward" size={13} color={Colors.forestDark} />
                    </TouchableOpacity>
                  </View>

                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.productsRow}
                  >
                    {biz.products.map((prod) => (
                      <View key={prod.id} style={styles.productItem}>
                        {prod.imageUrl ? (
                          <Image source={{ uri: prod.imageUrl }} style={styles.prodThumb} />
                        ) : (
                          <View
                            style={[
                              styles.prodThumb,
                              { backgroundColor: prod.accentColor || Colors.accentYellow },
                            ]}
                          />
                        )}
                        <View>
                          <Text style={styles.prodName} numberOfLines={1}>
                            {prod.name}
                          </Text>
                          <Text style={styles.prodPrice}>
                            R$ {prod.price.toFixed(2).replace('.', ',')}
                          </Text>
                        </View>
                      </View>
                    ))}
                  </ScrollView>
                </View>
              </View>
            );
          })}
            </>
          )}
        </ScrollView>

        {/* Bottom Navigation */}
        <View style={styles.bottomBar}>
          {(
            [
              { key: 'home', label: 'Início', icon: 'home' },
              { key: 'manage', label: 'Gerenciar', icon: 'storefront-outline' },
              { key: 'saved', label: 'Salvos', icon: 'bookmark-outline' },
              { key: 'profile', label: 'Perfil', icon: 'person-outline' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                style={styles.navTab}
                onPress={() => {
                  setActiveTab(tab.key);
                  if (tab.key === 'manage') void loadBusinesses('all');
                }}
              >
                {active && <View style={styles.activeTopLine} />}
                <Ionicons
                  name={tab.icon}
                  size={20}
                  color={active ? Colors.forestDark : Colors.textSecondary}
                />
                <Text style={[styles.navLabel, active && styles.navLabelActive]}>
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Modal
          visible={viewingBusiness !== undefined}
          animationType="slide"
          onRequestClose={() => setViewingBusinessId(null)}
        >
          <SafeAreaView style={styles.storeDetailScreen}>
            {viewingBusiness ? (
              <>
                <View style={styles.detailHeader}>
                  <View style={styles.detailHeaderText}>
                    <Text style={styles.modalTitle} numberOfLines={1}>{viewingBusiness.name}</Text>
                    <Text style={styles.modalSub}>{viewingBusiness.category}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.closeDetailButton}
                    onPress={() => setViewingBusinessId(null)}
                  >
                    <Ionicons name="close" size={22} color={Colors.textPrimary} />
                  </TouchableOpacity>
                </View>
                <ScrollView contentContainerStyle={styles.detailContent}>
                  {viewingBusiness.imageUrl ? (
                    <Image source={{ uri: viewingBusiness.imageUrl }} style={styles.detailStoreImage} />
                  ) : (
                    <View style={styles.detailStorePlaceholder}>
                      <Ionicons name="storefront-outline" size={44} color={Colors.forestDark} />
                    </View>
                  )}
                  <Text style={styles.detailSectionTitle}>Sobre a loja</Text>
                  <Text style={styles.detailText}>{viewingBusiness.address}</Text>
                  {viewingBusiness.openingHours ? (
                    <Text style={styles.detailText}>{viewingBusiness.openingHours}</Text>
                  ) : null}
                  <Text style={styles.detailSectionTitle}>Produtos</Text>
                  {viewingBusiness.products.map((product) => (
                    <View key={product.id} style={styles.detailProduct}>
                      {product.imageUrl ? (
                        <Image source={{ uri: product.imageUrl }} style={styles.detailProductImage} />
                      ) : (
                        <View style={styles.detailProductPlaceholder}>
                          <Ionicons name="image-outline" size={20} color={Colors.textMuted} />
                        </View>
                      )}
                      <View style={styles.detailProductInfo}>
                        <Text style={styles.detailProductName}>{product.name}</Text>
                        {product.description || product.notes ? (
                          <Text style={styles.detailText}>
                            {product.description || product.notes}
                          </Text>
                        ) : null}
                        {product.description && product.notes ? (
                          <Text style={styles.detailText}>Ingredientes: {product.notes}</Text>
                        ) : null}
                        <Text style={styles.detailProductPrice}>
                          R$ {product.price.toFixed(2).replace('.', ',')}
                        </Text>
                      </View>
                    </View>
                  ))}
                  {viewingBusiness.products.length === 0 ? (
                    <Text style={styles.detailText}>Ainda não há produtos cadastrados.</Text>
                  ) : null}
                </ScrollView>
                <View style={styles.detailActions}>
                  <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() => setViewingBusinessId(null)}
                  >
                    <Text style={styles.secondaryButtonText}>Fechar</Text>
                  </TouchableOpacity>
                  {viewingBusiness.userId === CURRENT_USER_ID ? (
                    <TouchableOpacity
                      style={styles.primaryButton}
                      onPress={() => {
                        startEditingStore(viewingBusiness);
                        setViewingBusinessId(null);
                        setActiveTab('manage');
                        void loadBusinesses('all');
                      }}
                    >
                      <Ionicons name="create-outline" size={16} color="#FFFFFF" />
                      <Text style={styles.primaryButtonText}>Editar minha loja</Text>
                    </TouchableOpacity>
                  ) : null}
                </View>
              </>
            ) : null}
          </SafeAreaView>
        </Modal>

        <Modal
          visible={deletionTarget !== null}
          transparent
          animationType="fade"
          onRequestClose={() => {
            if (!isDeletingItem) setDeletionTarget(null);
          }}
        >
          <View style={styles.deleteModalBackdrop}>
            <View style={styles.deleteModalCard}>
              <Text style={styles.deleteModalTitle}>
                {deletionTarget?.type === 'business'
                  ? 'Excluir estabelecimento?'
                  : 'Excluir produto?'}
              </Text>
              <Text style={styles.deleteModalText}>
                Tem certeza de que deseja excluir “{deletionTarget?.name}”?
              </Text>
              {deletionTarget?.type === 'business' ? (
                <Text style={styles.deleteModalHint}>
                  Para excluir a loja, remova primeiro todos os produtos vinculados.
                </Text>
              ) : null}
              <View style={styles.deleteModalActions}>
                <TouchableOpacity
                  style={[styles.secondaryButton, styles.deleteModalAction]}
                  onPress={() => setDeletionTarget(null)}
                  disabled={isDeletingItem}
                >
                  <Text style={styles.secondaryButtonText}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.deleteConfirmButton, styles.deleteModalAction]}
                  onPress={() => void deleteManagedItem()}
                  disabled={isDeletingItem}
                >
                  {isDeletingItem ? (
                    <ActivityIndicator size="small" color="#FFFFFF" />
                  ) : (
                    <Text style={styles.deleteConfirmText}>Excluir</Text>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  outerWrapper: {
    flex: 1,
    backgroundColor: Platform.OS === 'web' ? '#E6E2D6' : Colors.background,
    alignItems: 'center',
  },
  appContainer: {
    flex: 1,
    width: '100%',
    maxWidth: 440,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  schoolBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.accentYellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  discoverLabel: { fontSize: 10, fontWeight: '700', color: Colors.textSecondary },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 1 },
  locationTitle: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 24 },
  aiCard: {
    marginHorizontal: 16,
    borderRadius: 24,
    backgroundColor: Colors.forestDark,
    padding: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  bgCircle: {
    position: 'absolute',
    right: -40,
    top: -30,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: Colors.forestMedium,
    opacity: 0.55,
  },
  bgYellowCircle: {
    position: 'absolute',
    right: 60,
    bottom: -36,
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.accentYellow,
  },
  aiTagRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  aiTagText: { color: Colors.accentYellow, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  aiHeadline: { color: '#FFFFFF', fontSize: 23, fontWeight: '700', lineHeight: 29, marginBottom: 6 },
  aiSub: { color: '#C7D6CE', fontSize: 13, lineHeight: 18, marginBottom: 16 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingLeft: 14,
    paddingRight: 6,
    height: 50,
    gap: 8,
  },
  searchLocationBar: { marginTop: 8 },
  input: { flex: 1, fontSize: 14, color: Colors.textPrimary },
  submitBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: Colors.accentYellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipsRow: { flexDirection: 'row', gap: 8, marginTop: 14, paddingRight: 16 },
  chip: {
    backgroundColor: Colors.forestPill,
    borderWidth: 1,
    borderColor: '#37614F',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },
  chipText: { color: '#E5EFEA', fontSize: 12 },
  aiBanner: {
    marginTop: 12,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  aiBannerText: { color: '#FFFFFF', fontSize: 12, flex: 1 },
  clearBtnText: { color: Colors.accentYellow, fontSize: 12, fontWeight: '700' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 18,
    marginTop: 20,
  },
  eyebrow: { fontSize: 10, fontWeight: '800', letterSpacing: 0.8, color: Colors.accentGoldText },
  sectionTitle: { fontSize: 22, fontWeight: '700', color: Colors.textPrimary, marginTop: 2 },
  sectionMeta: { fontSize: 12, color: Colors.textSecondary },
  pillsRow: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 22,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  pillActive: { backgroundColor: Colors.forestDark, borderColor: Colors.forestDark },
  pillText: { fontSize: 13, fontWeight: '600', color: Colors.textPrimary },
  pillTextActive: { color: '#FFFFFF' },
  bizCard: {
    backgroundColor: Colors.surface,
    borderRadius: 22,
    marginHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  mediaBox: { height: 145, width: '100%', position: 'relative' },
  bannerImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  bannerPlaceholder: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  openBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: Colors.surface,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 14,
  },
  openText: { fontSize: 11, fontWeight: '700', color: Colors.badgeGreenText },
  bizBody: { padding: 16 },
  bizTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  bizTitleCol: { flex: 1 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, flexWrap: 'wrap' },
  bizName: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary, marginRight: 4 },
  ratingNum: { fontSize: 13, fontWeight: '700', color: Colors.textPrimary },
  reviewNum: { fontSize: 12, color: Colors.textMuted },
  bizMeta: { fontSize: 13, color: Colors.textSecondary, marginTop: 4 },
  walkTime: { fontWeight: '700', color: Colors.forestDark },
  manageScreen: { paddingHorizontal: 16, paddingBottom: 24 },
  profileScreen: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 24 },
  profileHero: { alignItems: 'center', paddingVertical: 24, gap: 8 },
  profileTitle: { fontSize: 24, fontWeight: '700', color: Colors.textPrimary },
  profileDescription: { fontSize: 14, color: Colors.textSecondary, textAlign: 'center' },
  profileEmail: { fontSize: 16, fontWeight: '600', color: Colors.textPrimary, marginTop: 6 },
  profileRestaurant: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginTop: 20,
    padding: 14,
    borderRadius: 14,
    backgroundColor: Colors.surfaceMuted,
  },
  profileRestaurantDetails: { flex: 1, gap: 4 },
  profileRestaurantName: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary },
  profileLogoutButton: { marginTop: 18 },
  authButtons: { gap: 10 },
  authNotice: {
    marginTop: 14,
    padding: 11,
    borderRadius: 10,
    backgroundColor: Colors.surfaceMuted,
    color: Colors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
  authBackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    marginBottom: 16,
  },
  authSubmitButton: { marginTop: 14 },
  authSwitchButton: { alignItems: 'center', paddingTop: 16 },
  authSwitchText: { color: Colors.forestDark, fontSize: 13, fontWeight: '700', textAlign: 'center' },
  manageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: 12,
  },
  primaryButton: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: Colors.forestDark,
  },
  primaryButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  ownerNote: { fontSize: 12, color: Colors.textSecondary, marginBottom: 14 },
  storeList: { gap: 8, marginBottom: 14 },
  storeListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  storeListMain: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  storeListItemActive: { borderColor: Colors.forestDark, backgroundColor: Colors.badgeGreenBg },
  storeListImage: { width: 42, height: 42, borderRadius: 10 },
  storeListImagePlaceholder: {
    width: 42,
    height: 42,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surfaceMuted,
  },
  storeListText: { flex: 1 },
  storeListName: { fontSize: 13, fontWeight: '700', color: Colors.textPrimary },
  storeListMeta: { fontSize: 11, color: Colors.textSecondary, marginTop: 3 },
  formCard: {
    padding: 16,
    marginBottom: 14,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  formTitle: { fontSize: 17, fontWeight: '700', color: Colors.textPrimary, marginBottom: 14 },
  formSubtitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 18,
    marginBottom: 12,
  },
  formGroup: { marginBottom: 12, gap: 6 },
  formLabel: { fontSize: 12, fontWeight: '700', color: Colors.textSecondary },
  formInput: {
    minHeight: 44,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    backgroundColor: Colors.background,
    color: Colors.textPrimary,
    fontSize: 14,
  },
  multilineInput: { minHeight: 76, textAlignVertical: 'top' },
  imageField: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  imagePreview: { width: 88, height: 88, borderRadius: 12, backgroundColor: Colors.surfaceMuted },
  imageEmpty: {
    width: 88,
    height: 88,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surfaceMuted,
  },
  imageActions: { flex: 1, gap: 8 },
  secondaryButton: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    backgroundColor: Colors.surfaceMuted,
  },
  secondaryButtonText: { fontSize: 12, fontWeight: '700', color: Colors.forestDark },
  removeImageText: { fontSize: 12, fontWeight: '600', color: '#A33B32' },
  saveButton: { alignSelf: 'flex-start', minWidth: 150 },
  productEditRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  productEditMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 9,
  },
  deleteIconButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: '#FCE9E7',
  },
  productEditImage: { width: 42, height: 42, borderRadius: 10 },
  productEditImagePlaceholder: {
    width: 42,
    height: 42,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surfaceMuted,
  },
  emptyProducts: { color: Colors.textSecondary, fontSize: 13, paddingVertical: 10 },
  formButtonRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  errorMessage: {
    color: '#9B2C23',
    backgroundColor: '#FCE9E7',
    padding: 11,
    borderRadius: 10,
    marginHorizontal: 16,
    marginTop: 10,
    fontSize: 13,
  },
  deleteModalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  deleteModalCard: {
    padding: 20,
    borderRadius: 18,
    backgroundColor: Colors.surface,
  },
  deleteModalTitle: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary },
  deleteModalText: { marginTop: 10, fontSize: 14, lineHeight: 20, color: Colors.textSecondary },
  deleteModalHint: { marginTop: 8, fontSize: 12, lineHeight: 18, color: Colors.textSecondary },
  deleteModalActions: { flexDirection: 'row', gap: 10, marginTop: 20 },
  deleteModalAction: { flex: 1 },
  deleteConfirmButton: {
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#A33B32',
  },
  deleteConfirmText: { fontSize: 12, fontWeight: '700', color: '#FFFFFF' },
  successMessage: {
    color: Colors.badgeGreenText,
    backgroundColor: Colors.badgeGreenBg,
    padding: 11,
    borderRadius: 10,
    marginTop: 8,
    fontSize: 13,
  },
  bookmarkBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 10,
  },
  productsLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  productsLabel: { fontSize: 10, fontWeight: '800', color: Colors.textSecondary },
  viewStoreButton: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  viewStoreText: { fontSize: 12, fontWeight: '700', color: Colors.forestDark },
  productsRow: { gap: 10 },
  productItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceMuted,
    borderRadius: 14,
    padding: 8,
    paddingRight: 12,
    gap: 9,
  },
  prodThumb: { width: 34, height: 34, borderRadius: 10 },
  prodName: { fontSize: 12, fontWeight: '600', color: Colors.textPrimary },
  prodPrice: { fontSize: 12, fontWeight: '700', color: Colors.textSecondary, marginTop: 1 },
  bottomBar: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingBottom: 10,
    paddingTop: 6,
  },
  navTab: { flex: 1, alignItems: 'center', justifyContent: 'center', position: 'relative', paddingTop: 4 },
  activeTopLine: {
    position: 'absolute',
    top: -6,
    width: 24,
    height: 3,
    borderRadius: 2,
    backgroundColor: Colors.accentYellow,
  },
  navLabel: { fontSize: 11, fontWeight: '600', color: Colors.textSecondary, marginTop: 3 },
  navLabelActive: { color: Colors.forestDark, fontWeight: '700' },
  storeDetailScreen: { flex: 1, backgroundColor: Colors.background },
  detailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  detailHeaderText: { flex: 1, marginRight: 12 },
  modalTitle: { fontSize: 17, fontWeight: '700', color: Colors.textPrimary },
  modalSub: { fontSize: 12, color: Colors.textSecondary, marginTop: 3 },
  closeDetailButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 19,
    backgroundColor: Colors.surfaceMuted,
  },
  detailContent: { padding: 16, paddingBottom: 24 },
  detailStoreImage: { width: '100%', height: 200, borderRadius: 18, marginBottom: 18 },
  detailStorePlaceholder: {
    width: '100%',
    height: 170,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: Colors.surfaceMuted,
    marginBottom: 18,
  },
  detailSectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 8,
    marginBottom: 8,
  },
  detailText: { fontSize: 13, color: Colors.textSecondary, marginBottom: 6 },
  detailProduct: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  detailProductImage: { width: 72, height: 72, borderRadius: 12 },
  detailProductPlaceholder: {
    width: 72,
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: Colors.surfaceMuted,
  },
  detailProductInfo: { flex: 1 },
  detailProductName: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary, marginBottom: 4 },
  detailProductPrice: { fontSize: 14, fontWeight: '700', color: Colors.forestDark, marginTop: 3 },
  detailActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
});