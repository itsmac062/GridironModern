// src/components/TeamManager.jsx
import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trash2, Edit, Save, X, Plus, Upload, Download } from 'lucide-react';

const POSITIONS = ['QB', 'RB', 'WR', 'TE', 'OL', 'DL', 'LB', 'CB', 'S', 'K', 'P', 'LS'];

const TeamManager = ({ 
  team = {}, 
  onUpdate = () => {}, 
  onAddPlayer = () => {}, 
  onRemovePlayer = () => {}, 
  onUpdatePlayer = () => {}, 
  onImportRoster = () => {}
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [teamData, setTeamData] = useState(team);
  const [newPlayer, setNewPlayer] = useState({
    firstName: '',
    lastName: '',
    position: '',
    number: '',
    age: 21,
    overall: 70,
    potential: 80
  });
  const fileInputRef = useRef(null);
  const [error, setError] = useState(null);

  // Reset teamData when team prop changes
  useEffect(() => {
    try {
      setTeamData(team);
    } catch (err) {
      console.error('Error setting team data:', err);
      setError(err);
    }
  }, [team]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTeamData(prev => ({ ...prev, [name]: value }));
  };

  const handlePlayerInputChange = (e) => {
    const { name, value } = e.target;
    setNewPlayer(prev => ({
      ...prev,
      [name]: name === 'age' || name === 'overall' || name === 'potential' 
        ? parseInt(value) || 0 
        : value
    }));
  };

  const handleSaveTeam = () => {
    try {
      onUpdate(teamData);
      setIsEditing(false);
    } catch (err) {
      console.error('Error saving team:', err);
      setError(err);
    }
  };

  const handleAddPlayer = () => {
    try {
      onAddPlayer(team.id, newPlayer);
      setNewPlayer({
        firstName: '',
        lastName: '',
        position: '',
        number: '',
        age: 21,
        overall: 70,
        potential: 80
      });
    } catch (err) {
      console.error('Error adding player:', err);
      setError(err);
    }
  };

  const handleImportRoster = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const rosterData = JSON.parse(event.target.result);
            if (Array.isArray(rosterData)) {
                onImportRoster(team.id, rosterData);
            }
        } catch (error) {
            console.error('Error parsing roster file:', error);
            setError(error);
        }
    };
    reader.readAsText(file);
  };

  const exportRoster = () => {
    try {
      const dataStr = JSON.stringify(team.players, null, 2);
      const dataUri = `data:application/json;charset=utf-8,${encodeURIComponent(dataStr)}`;
      
      const exportName = `${team.city || 'team'}_${team.name || 'roster'}.json`.replace(/ /g, '_');
      
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportName);
      linkElement.click();
    } catch (err) {
      console.error('Error exporting roster:', err);
      setError(err);
    }
  };

    return (
        <Card className="mb-6">
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    {isEditing ? (
                        <div className="flex gap-2 items-center">
                            <Input
                                name="city"
                                value={teamData.city}
                                onChange={handleInputChange}
                                placeholder="City"
                                className="w-32"
                            />
                            <Input
                                name="name"
                                value={teamData.name}
                                onChange={handleInputChange}
                                placeholder="Team Name"
                                className="w-48"
                            />
                            <Input
                                name="abbreviation"
                                value={teamData.abbreviation}
                                onChange={handleInputChange}
                                placeholder="ABC"
                                maxLength={3}
                                className="w-20"
                            />
                        </div>
                    ) : (
                        <CardTitle>
                            {team.city} {team.name} ({team.abbreviation})
                        </CardTitle>
                    )}
                </div>
                <div className="flex gap-2">
                    {isEditing ? (
                        <>
                            <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                                <X className="h-4 w-4 mr-1" /> Cancel
                            </Button>
                            <Button size="sm" onClick={handleSaveTeam}>
                                <Save className="h-4 w-4 mr-1" /> Save
                            </Button>
                        </>
                    ) : (
                        <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                            <Edit className="h-4 w-4 mr-1" /> Edit Team
                        </Button>
                    )}
                </div>
            </CardHeader>
            <CardContent>
                <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                        <h3 className="font-medium">Roster Management</h3>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={exportRoster}>
                                <Download className="h-4 w-4 mr-1" /> Export Roster
                            </Button>
                            <Button 
                                variant="outline" 
                                size="sm" 
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <Upload className="h-4 w-4 mr-1" /> Import Roster
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleImportRoster}
                                    accept=".json"
                                    className="hidden"
                                />
                            </Button>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                        <Input
                            name="firstName"
                            value={newPlayer.firstName}
                            onChange={handlePlayerInputChange}
                            placeholder="First Name"
                        />
                        <Input
                            name="lastName"
                            value={newPlayer.lastName}
                            onChange={handlePlayerInputChange}
                            placeholder="Last Name"
                        />
                        <Select
                            value={newPlayer.position}
                            onValueChange={(value) => 
                                setNewPlayer(prev => ({ ...prev, position: value }))
                            }
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Position" />
                            </SelectTrigger>
                            <SelectContent>
                                {POSITIONS.map(pos => (
                                    <SelectItem key={pos} value={pos}>{pos}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <div className="flex gap-2">
                            <Input
                                name="number"
                                type="number"
                                min="0"
                                max="99"
                                value={newPlayer.number}
                                onChange={handlePlayerInputChange}
                                placeholder="#"
                                className="w-20"
                            />
                            <Button 
                                onClick={handleAddPlayer}
                                disabled={!newPlayer.firstName || !newPlayer.lastName || !newPlayer.position}
                            >
                                <Plus className="h-4 w-4 mr-1" /> Add Player
                            </Button>
                        </div>
                    </div>

                    <div className="border rounded-md">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Position</TableHead>
                                    <TableHead>Age</TableHead>
                                    <TableHead>OVR</TableHead>
                                    <TableHead>POT</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {team.players.map((player) => (
                                    <TableRow key={player.id}>
                                        <TableCell>{player.number}</TableCell>
                                        <TableCell>{player.firstName} {player.lastName}</TableCell>
                                        <TableCell>{player.position}</TableCell>
                                        <TableCell>{player.age}</TableCell>
                                        <TableCell>{player.overall}</TableCell>
                                        <TableCell>{player.potential}</TableCell>
                                        <TableCell>
                                            <Button 
                                                variant="ghost" 
                                                size="icon" 
                                                onClick={() => onRemovePlayer(team.id, player.id)}
                                            >
                                                <Trash2 className="h-4 w-4 text-red-500" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {team.players.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={7} className="text-center py-4 text-muted-foreground">
                                            No players on the roster yet.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default TeamManager;