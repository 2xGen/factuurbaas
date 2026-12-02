'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { PlusCircle, Trash2, Edit3, Link as LinkIcon, ExternalLink, Loader2 } from 'lucide-react';

const FooterLinksSection = () => {
  const { toast } = useToast();
  const [managedLinks, setManagedLinks] = useState([]);
  const [isLoadingManagedLinks, setIsLoadingManagedLinks] = useState(false);
  const [newLinkTitle, setNewLinkTitle] = useState('');
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [editingLink, setEditingLink] = useState(null);

  const fetchManagedLinks = useCallback(async () => {
    setIsLoadingManagedLinks(true);
    try {
      const res = await fetch('/api/admin/cms/managed-links', { credentials: 'same-origin' });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload.error || 'Laden mislukt');
      setManagedLinks(payload.data || []);
    } catch (error) {
      toast({ title: "Fout bij laden footer blog links", description: error.message, variant: "destructive" });
    } finally {
      setIsLoadingManagedLinks(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchManagedLinks();
  }, [fetchManagedLinks]);

  const handleAddManagedLink = async () => {
    if (!newLinkTitle.trim() || !newLinkUrl.trim()) {
      toast({ title: "Validatie Fout", description: "Titel en URL zijn verplicht.", variant: "destructive" });
      return;
    }
    try {
      const res = await fetch('/api/admin/cms/managed-links', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newLinkTitle, url: newLinkUrl }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload.error || 'Toevoegen mislukt');
      setManagedLinks((prev) => [payload.data, ...prev]);
      setNewLinkTitle('');
      setNewLinkUrl('');
      toast({ title: "Blog Link Toegevoegd", description: "Link succesvol opgeslagen voor footer." });
    } catch (error) {
      toast({ title: "Fout bij toevoegen link", description: error.message, variant: "destructive" });
    }
  };

  const handleUpdateManagedLink = async () => {
    if (!editingLink || !editingLink.title.trim() || !editingLink.url.trim()) {
      toast({ title: "Validatie Fout", description: "Titel en URL zijn verplicht.", variant: "destructive" });
      return;
    }
    try {
      const res = await fetch('/api/admin/cms/managed-links', {
        method: 'PATCH',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editingLink.id,
          title: editingLink.title,
          url: editingLink.url,
        }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload.error || 'Bijwerken mislukt');
      setManagedLinks((prev) => prev.map((link) => (link.id === payload.data.id ? payload.data : link)));
      setEditingLink(null);
      toast({ title: "Blog Link Bijgewerkt", description: "Link succesvol bijgewerkt." });
    } catch (error) {
      toast({ title: "Fout bij bijwerken link", description: error.message, variant: "destructive" });
    }
  };

  const handleDeleteManagedLink = async (linkId) => {
    try {
      const res = await fetch(`/api/admin/cms/managed-links?id=${encodeURIComponent(linkId)}`, {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload.error || 'Verwijderen mislukt');
      setManagedLinks((prev) => prev.filter((link) => link.id !== linkId));
      toast({ title: "Blog Link Verwijderd" });
    } catch (error) {
      toast({ title: "Fout bij verwijderen link", description: error.message, variant: "destructive" });
    }
  };

  return (
    <Card className="mb-8 shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl text-sky-700 font-heading flex items-center">
          <LinkIcon size={28} className="mr-3 text-sky-600" />
          Beheer Footer Blog Links
        </CardTitle>
        <CardDescription>Links die in de website footer getoond worden naar `blog.factuurbaas.nl`.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <Label htmlFor="newLinkTitleFooter">Link Titel</Label>
            <Input id="newLinkTitleFooter" value={newLinkTitle} onChange={e => setNewLinkTitle(e.target.value)} placeholder="Titel van blog post" />
          </div>
          <div>
            <Label htmlFor="newLinkUrlFooter">Link URL</Label>
            <Input id="newLinkUrlFooter" type="url" value={newLinkUrl} onChange={e => setNewLinkUrl(e.target.value)} placeholder="https://blog.factuurbaas.nl/artikel-url" />
          </div>
        </div>
        <Button onClick={handleAddManagedLink} className="bg-sky-600 hover:bg-sky-700 text-white">
          <PlusCircle size={18} className="mr-2" /> Link Toevoegen
        </Button>
        
        {isLoadingManagedLinks ? <Loader2 className="animate-spin h-8 w-8 text-sky-600 mx-auto mt-4" /> : (
          managedLinks.length > 0 ? (
            <div className="mt-6 max-h-96 overflow-y-auto">
              <Table>
                <TableHeader><TableRow><TableHead>Titel</TableHead><TableHead>URL</TableHead><TableHead>Acties</TableHead></TableRow></TableHeader>
                <TableBody>
                  {managedLinks.map(link => (
                    <TableRow key={link.id}>
                      <TableCell>{link.title}</TableCell>
                      <TableCell><a href={link.url} target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:underline truncate max-w-xs inline-block">{link.url} <ExternalLink size={14} className="inline ml-1" /></a></TableCell>
                      <TableCell className="space-x-2">
                         <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" onClick={() => setEditingLink({...link})}><Edit3 size={16} className="text-amber-600" /></Button>
                          </DialogTrigger>
                          {editingLink && editingLink.id === link.id && (
                          <DialogContent>
                            <DialogHeader><DialogTitle>Bewerk Footer Blog Link</DialogTitle></DialogHeader>
                            <div className="space-y-4 py-4">
                              <div><Label htmlFor="editLinkTitleFooter">Titel</Label><Input id="editLinkTitleFooter" value={editingLink.title} onChange={e => setEditingLink(prev => ({...prev, title: e.target.value}))} /></div>
                              <div><Label htmlFor="editLinkUrlFooter">URL</Label><Input id="editLinkUrlFooter" type="url" value={editingLink.url} onChange={e => setEditingLink(prev => ({...prev, url: e.target.value}))} /></div>
                            </div>
                            <DialogFooter>
                              <DialogClose asChild><Button variant="outline" onClick={() => setEditingLink(null)}>Annuleren</Button></DialogClose>
                              <Button onClick={() => { handleUpdateManagedLink(); if (editingLink) document.dispatchEvent(new KeyboardEvent('keydown', {'key': 'Escape'})); }}>Opslaan</Button>
                            </DialogFooter>
                          </DialogContent>
                          )}
                        </Dialog>
                        <Button variant="outline" size="sm" onClick={() => handleDeleteManagedLink(link.id)}><Trash2 size={16} className="text-red-600" /></Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : <p className="text-slate-500 mt-4">Nog geen footer links toegevoegd.</p>
        )}
      </CardContent>
    </Card>
  );
};

export default FooterLinksSection;