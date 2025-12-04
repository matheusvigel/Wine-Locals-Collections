import React, { useState, useEffect, useRef } from 'react';
import { Collection, PlaceItem } from '../types';
import { storageService } from '../services/storage';
import { AUTHORS } from '../data/initialData';

// --- RICH TEXT EDITOR COMPONENT ---
interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange, placeholder, className }) => {
  const editorRef = useRef<HTMLDivElement>(null);

  // Handle external value changes (e.g. loading a different item)
  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value;
    }
  }, [value]);

  const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
    const html = e.currentTarget.innerHTML;
    onChange(html);
  };

  const exec = (command: string, value: string | undefined = undefined) => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
    editorRef.current?.focus();
  };

  return (
    <div className={`border rounded-md border-stone-300 bg-white overflow-hidden focus-within:ring-1 focus-within:ring-red-800 focus-within:border-red-800 transition-shadow ${className}`}>
      {/* Toolbar */}
      <div className="flex items-center space-x-1 bg-stone-50 border-b border-stone-200 p-1.5">
        <button type="button" onClick={() => exec('bold')} className="p-1.5 text-stone-600 hover:bg-stone-200 rounded" title="Negrito">
          <strong className="font-serif">B</strong>
        </button>
        <button type="button" onClick={() => exec('italic')} className="p-1.5 text-stone-600 hover:bg-stone-200 rounded" title="Itálico">
          <em className="font-serif">I</em>
        </button>
        <button type="button" onClick={() => exec('underline')} className="p-1.5 text-stone-600 hover:bg-stone-200 rounded underline" title="Sublinhado">
          U
        </button>
        <div className="w-px h-4 bg-stone-300 mx-1" />
        <button type="button" onClick={() => exec('insertUnorderedList')} className="p-1.5 text-stone-600 hover:bg-stone-200 rounded" title="Lista com marcadores">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
        <button type="button" onClick={() => exec('formatBlock', '<h3>')} className="p-1.5 text-stone-600 hover:bg-stone-200 rounded font-serif text-xs font-bold" title="Cabeçalho">
          H3
        </button>
      </div>
      {/* Editable Area */}
      <div
        ref={editorRef}
        contentEditable
        className="p-3 min-h-[120px] max-h-[400px] overflow-y-auto outline-none prose prose-sm max-w-none prose-p:my-2 prose-ul:my-2 prose-li:my-0 prose-headings:font-serif prose-headings:mt-4 prose-headings:mb-2"
        onInput={handleInput}
        dangerouslySetInnerHTML={{ __html: value }}
        suppressContentEditableWarning
      />
    </div>
  );
};

// --- MAIN DASHBOARD COMPONENT ---
export const AdminDashboard: React.FC = () => {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [editingCollection, setEditingCollection] = useState<Collection | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadCollections();
  }, []);

  const loadCollections = async () => {
    const data = await storageService.getCollections();
    setCollections(data);
  };

  // --- HELPER: Convert File to Base64 ---
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleCreate = () => {
    const newCollection: Collection = {
      id: `col-${Date.now()}`,
      title: 'Nova Coleção',
      subtitle: 'Subtítulo aqui',
      description: '<p>Comece a escrever a descrição da coleção...</p>',
      images: ['https://picsum.photos/1600/900'],
      authors: [AUTHORS.admin],
      type: 'Guide',
      perfectFor: [],
      items: []
    };
    setEditingCollection(newCollection);
    setIsCreating(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCollection) {
      setIsSaving(true);
      // Sanitize data: trim tags and remove empty strings
      const cleanCollection = {
        ...editingCollection,
        perfectFor: editingCollection.perfectFor.map(s => s.trim()).filter(s => s),
        items: editingCollection.items.map(item => ({
          ...item,
          perfectFor: item.perfectFor.map(s => s.trim()).filter(s => s)
        }))
      };

      await storageService.saveCollection(cleanCollection);
      await loadCollections();
      
      setEditingCollection(null);
      setIsCreating(false);
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta coleção?')) {
      await storageService.deleteCollection(id);
      await loadCollections();
    }
  };

  const updateCollectionField = (field: keyof Collection, value: any) => {
    if (editingCollection) {
      setEditingCollection({ ...editingCollection, [field]: value });
    }
  };

  const handleCollectionImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && editingCollection) {
      try {
        const base64 = await fileToBase64(e.target.files[0]);
        const newImages = [...editingCollection.images];
        newImages[0] = base64; // Replace first image
        updateCollectionField('images', newImages);
      } catch (err) {
        console.error("Error uploading image", err);
      }
    }
  };

  const updateItem = (index: number, field: keyof PlaceItem, value: any) => {
    if (!editingCollection) return;
    const newItems = [...editingCollection.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setEditingCollection({ ...editingCollection, items: newItems });
  };

  const handleItemImageUpload = async (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
     if (e.target.files && e.target.files[0] && editingCollection) {
      try {
        const base64 = await fileToBase64(e.target.files[0]);
        const newItems = [...editingCollection.items];
        const itemImages = [...newItems[index].images];
        itemImages[0] = base64; // Replace first image
        newItems[index] = { ...newItems[index], images: itemImages };
        setEditingCollection({ ...editingCollection, items: newItems });
      } catch (err) {
        console.error("Error uploading item image", err);
      }
    }
  }

  const addNewItem = () => {
    if (!editingCollection) return;
    const newItem: PlaceItem = {
      id: `item-${Date.now()}`,
      title: 'Novo Lugar',
      type: 'Tipo',
      description: '<p>Descrição...</p>',
      images: ['https://picsum.photos/800/600'],
      perfectFor: [],
    };
    setEditingCollection({ 
      ...editingCollection, 
      items: [...editingCollection.items, newItem] 
    });
  };

  const removeItem = (index: number) => {
    if (!editingCollection) return;
    const newItems = editingCollection.items.filter((_, i) => i !== index);
    setEditingCollection({ ...editingCollection, items: newItems });
  };

  if (editingCollection) {
    return (
      <div className="max-w-4xl mx-auto p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold serif">
            {isCreating ? 'Criar Coleção' : 'Editar Coleção'}
          </h2>
          <button onClick={() => setEditingCollection(null)} className="text-stone-500 underline">Cancelar</button>
        </div>
        
        <form onSubmit={handleSave} className="space-y-6 bg-white p-6 rounded-xl shadow-sm border border-stone-200">
          <div className="grid grid-cols-1 gap-6">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-bold text-stone-700">Título</label>
                    <input 
                        type="text" 
                        value={editingCollection.title} 
                        onChange={e => updateCollectionField('title', e.target.value)}
                        className="mt-1 block w-full rounded-md border-stone-300 shadow-sm focus:border-red-800 focus:ring-red-800 p-2 border"
                    />
                </div>
                <div>
                    <label className="block text-sm font-bold text-stone-700">Tipo</label>
                    <select
                        value={editingCollection.type}
                        onChange={e => updateCollectionField('type', e.target.value)}
                        className="mt-1 block w-full rounded-md border-stone-300 shadow-sm focus:border-red-800 focus:ring-red-800 p-2 border"
                    >
                        <option value="Guide">Guide</option>
                        <option value="Hit List">Hit List</option>
                        <option value="Wine Selection">Wine Selection</option>
                    </select>
                </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-stone-700">Subtítulo</label>
              <input 
                type="text" 
                value={editingCollection.subtitle} 
                onChange={e => updateCollectionField('subtitle', e.target.value)}
                className="mt-1 block w-full rounded-md border-stone-300 shadow-sm focus:border-red-800 focus:ring-red-800 p-2 border"
              />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-stone-700 mb-1">Descrição</label>
              <RichTextEditor 
                value={editingCollection.description} 
                onChange={val => updateCollectionField('description', val)}
              />
            </div>
            
             {/* Collection Cover Image Upload */}
             <div className="bg-stone-50 p-4 rounded-lg border border-stone-200">
              <label className="block text-sm font-bold text-stone-700 mb-2">Imagem de Capa</label>
              <div className="flex items-start space-x-4">
                <div className="w-32 h-20 bg-stone-200 rounded overflow-hidden flex-shrink-0">
                    <img src={editingCollection.images[0]} alt="Preview" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                    <input 
                        type="file" 
                        accept="image/*"
                        onChange={handleCollectionImageUpload}
                        className="block w-full text-sm text-stone-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-red-700 hover:file:bg-red-100 mb-2"
                    />
                    <p className="text-xs text-stone-400 mb-1">OU cole a URL:</p>
                    <input 
                        type="text" 
                        value={editingCollection.images[0]} 
                        onChange={e => {
                            const imgs = [...editingCollection.images];
                            imgs[0] = e.target.value;
                            updateCollectionField('images', imgs);
                        }}
                        placeholder="https://..."
                        className="block w-full rounded-md border-stone-300 shadow-sm focus:border-red-800 focus:ring-red-800 p-2 border text-xs"
                    />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-stone-700">Tags (separadas por vírgula)</label>
              <input 
                type="text" 
                placeholder="ex: Bar de Vinho, Encontro, Ar Livre"
                value={editingCollection.perfectFor.join(', ')} 
                onChange={e => updateCollectionField('perfectFor', e.target.value.split(','))}
                className="mt-1 block w-full rounded-md border-stone-300 shadow-sm focus:border-red-800 focus:ring-red-800 p-2 border"
              />
            </div>
          </div>

          <div className="border-t border-stone-200 pt-6">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold serif">Itens da Coleção</h3>
                <button type="button" onClick={addNewItem} className="text-sm bg-stone-100 hover:bg-stone-200 px-3 py-1 rounded">
                    + Adicionar Item
                </button>
            </div>
            
            <div className="space-y-4">
                {editingCollection.items.map((item, idx) => (
                    <div key={item.id} className="bg-stone-50 p-4 rounded border border-stone-200 relative">
                        <button 
                            type="button" 
                            onClick={() => removeItem(idx)}
                            className="absolute top-2 right-2 text-red-600 hover:text-red-800 text-xs z-10 bg-white px-2 py-1 rounded border border-red-100"
                        >
                            Remover Item
                        </button>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                             <input 
                                type="text" 
                                placeholder="Nome do Lugar"
                                value={item.title} 
                                onChange={e => updateItem(idx, 'title', e.target.value)}
                                className="border p-2 rounded text-sm"
                            />
                             <input 
                                type="text" 
                                placeholder="Tipo (ex: Vinícola)"
                                value={item.type} 
                                onChange={e => updateItem(idx, 'type', e.target.value)}
                                className="border p-2 rounded text-sm"
                            />
                             <input 
                                type="text" 
                                placeholder="Cidade (Opcional)"
                                value={item.city || ''} 
                                onChange={e => updateItem(idx, 'city', e.target.value)}
                                className="border p-2 rounded text-sm"
                            />
                            <input 
                                type="text" 
                                placeholder="Endereço (Opcional)"
                                value={item.address || ''} 
                                onChange={e => updateItem(idx, 'address', e.target.value)}
                                className="border p-2 rounded text-sm"
                            />
                            
                            <div className="sm:col-span-2">
                                <label className="block text-xs font-bold text-stone-500 mb-1">Descrição</label>
                                <RichTextEditor 
                                    value={item.description}
                                    onChange={val => updateItem(idx, 'description', val)}
                                />
                            </div>
                            
                            {/* Item Image Upload */}
                            <div className="sm:col-span-2 flex items-center space-x-3 bg-white p-2 rounded border border-stone-200">
                                <div className="w-16 h-16 bg-stone-100 rounded overflow-hidden flex-shrink-0">
                                     <img src={item.images[0]} alt="" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                    <input 
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => handleItemImageUpload(idx, e)}
                                        className="block w-full text-xs text-stone-500 file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-stone-100 file:text-stone-700 hover:file:bg-stone-200 mb-1"
                                    />
                                     <input 
                                        type="text" 
                                        placeholder="Ou URL da Imagem"
                                        value={item.images[0]} 
                                        onChange={e => {
                                            const newImages = [...item.images];
                                            newImages[0] = e.target.value;
                                            updateItem(idx, 'images', newImages);
                                        }}
                                        className="w-full border p-1 rounded text-xs"
                                    />
                                </div>
                            </div>

                            <input 
                                type="text" 
                                placeholder="URL de Reserva/Compra"
                                value={item.reserveUrl || ''} 
                                onChange={e => updateItem(idx, 'reserveUrl', e.target.value)}
                                className="border p-2 rounded text-sm"
                            />
                            <div className="flex items-center space-x-2">
                                <label className="text-xs font-bold">Link ID de outra Coleção:</label>
                                <input 
                                    type="text" 
                                    placeholder="ID Opcional"
                                    value={item.linkToCollectionId || ''} 
                                    onChange={e => updateItem(idx, 'linkToCollectionId', e.target.value)}
                                    className="flex-1 border p-2 rounded text-sm"
                                />
                            </div>
                             <input 
                                type="text" 
                                placeholder="Tags do Item (separadas por vírgula)"
                                value={item.perfectFor.join(', ')} 
                                onChange={e => updateItem(idx, 'perfectFor', e.target.value.split(','))}
                                className="sm:col-span-2 border p-2 rounded text-sm"
                            />
                        </div>
                    </div>
                ))}
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button 
              type="submit" 
              disabled={isSaving}
              className={`bg-red-800 text-white px-6 py-2 rounded hover:bg-red-900 transition-colors font-bold ${isSaving ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isSaving ? 'Salvando...' : 'Salvar Coleção'}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold serif text-stone-900">Backoffice</h1>
        <button 
          onClick={handleCreate}
          className="bg-stone-900 text-white px-4 py-2 rounded hover:bg-stone-800 transition-colors"
        >
          + Nova Coleção
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
        <table className="min-w-full divide-y divide-stone-200">
          <thead className="bg-stone-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-stone-500 uppercase tracking-wider">Título</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-stone-500 uppercase tracking-wider">Tipo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-stone-500 uppercase tracking-wider">Itens</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-stone-500 uppercase tracking-wider">Autores</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-stone-500 uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-stone-200">
            {collections.map((col) => (
              <tr key={col.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <img className="h-10 w-10 rounded-md object-cover mr-3" src={col.images[0]} alt="" />
                    <div className="text-sm font-medium text-stone-900">{col.title}</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-stone-500">
                  <span className="px-2 py-1 bg-stone-100 rounded-full text-xs">{col.type}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-stone-500">
                  {col.items.length} lugares
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-stone-500">
                  {col.authors.map(a => a.name).join(', ')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button 
                    onClick={() => setEditingCollection(col)}
                    className="text-red-800 hover:text-red-900 mr-4"
                  >
                    Editar
                  </button>
                  <button 
                    onClick={() => handleDelete(col.id)}
                    className="text-stone-400 hover:text-stone-600"
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};