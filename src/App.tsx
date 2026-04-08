/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  User, 
  Calendar as CalendarIcon,
  Trophy,
  Users,
  MapPin,
  Clock,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  isSameMonth, 
  isSameDay, 
  addDays, 
  eachDayOfInterval 
} from 'date-fns';
import { es } from 'date-fns/locale';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { SportEvent, SportType } from './types';
import { EVENTS } from './constants';

const SPORT_COLORS: Record<SportType, string> = {
  football: 'bg-[#0088CC]',
  athletics: 'bg-[#F27D26]',
  tennis: 'bg-[#22C55E]',
  basketball: 'bg-[#E11D48]',
  marathon: 'bg-gradient-to-br from-[#F27D26] to-[#EA580C]'
};

const SPORT_ICONS: Record<SportType, React.ReactNode> = {
  football: <div className="w-4 h-4 rounded-full border border-white flex items-center justify-center"><div className="w-2 h-2 bg-white rounded-full opacity-50" /></div>,
  athletics: <div className="w-4 h-4 flex items-center justify-center"><div className="w-3 h-3 border-2 border-white rounded-full" /></div>,
  tennis: <div className="w-4 h-4 flex items-center justify-center"><div className="w-3 h-3 border-2 border-white rounded-full opacity-70" /></div>,
  basketball: <div className="w-4 h-4 flex items-center justify-center"><div className="w-3 h-3 border-2 border-white rounded-full" /></div>,
  marathon: <div className="w-4 h-4 flex items-center justify-center"><div className="w-3 h-3 border-2 border-white rounded-full" /></div>
};

export default function App() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 3, 1)); // April 2026
  const [selectedSport, setSelectedSport] = useState<SportType | 'all'>('all');
  const [selectedDay, setSelectedDay] = useState<Date | null>(new Date(2026, 3, 18));
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const calendarDays = useMemo(() => {
    return eachDayOfInterval({ start: startDate, end: endDate });
  }, [startDate, endDate]);

  const filteredEvents = useMemo(() => {
    return EVENTS.filter(event => selectedSport === 'all' || event.type === selectedSport);
  }, [selectedSport]);

  const eventsByDay = useMemo(() => {
    const map: Record<string, SportEvent[]> = {};
    filteredEvents.forEach(event => {
      const key = format(event.date, 'yyyy-MM-dd');
      if (!map[key]) map[key] = [];
      map[key].push(event);
    });
    return map;
  }, [filteredEvents]);

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const selectedDayEvents = selectedDay ? eventsByDay[format(selectedDay, 'yyyy-MM-dd')] || [] : [];

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#1E293B]">
      {/* Navbar */}
      <nav className="bg-[#003366] text-white px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/20 rounded flex items-center justify-center transform rotate-45">
              <div className="w-4 h-4 bg-white rounded-sm transform -rotate-45" />
            </div>
            <span className="font-bold text-xl tracking-tight">ARENAS 360</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium opacity-80 uppercase tracking-wider">
            <a href="#" className="hover:opacity-100 transition-opacity">Resultados</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Ranking</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Récords</a>
            <div className="flex items-center gap-1 cursor-pointer hover:opacity-100 transition-opacity border-b-2 border-white pb-1">
              <span>Calendario</span>
              <ChevronDown size={14} />
            </div>
            <div className="flex items-center gap-1 cursor-pointer hover:opacity-100 transition-opacity">
              <span>Atletas</span>
              <ChevronDown size={14} />
            </div>
            <div className="flex items-center gap-1 cursor-pointer hover:opacity-100 transition-opacity">
              <span>Inscripciones</span>
              <ChevronDown size={14} />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <Search size={20} />
          </button>
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <User size={20} />
          </button>
          <button className="md:hidden p-2 hover:bg-white/10 rounded-full transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1 h-12 bg-[#F27D26]" />
            <h1 className="text-4xl font-bold uppercase tracking-tight text-[#0F172A]">Calendario de Pruebas</h1>
          </div>
          <p className="text-sm font-semibold text-[#64748B] uppercase tracking-widest ml-3">Arenas 360 Open 2028</p>
        </div>

        {/* Hero Card */}
        <div className="relative overflow-hidden rounded-2xl bg-[#002244] text-white p-8 mb-12 shadow-2xl">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-500/20 to-transparent pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-400 mb-2">Calendario Oficial</p>
              <h2 className="text-4xl font-bold italic mb-6">ARENAS 360 OPEN 2026</h2>
              <div className="flex items-center gap-6 text-xs font-medium opacity-80 uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  <CalendarIcon size={14} />
                  <span>6 Pruebas</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={14} />
                  <span>11 Inscritos</span>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10 flex items-center gap-4">
              <div className="text-center">
                <p className="text-[10px] uppercase tracking-widest opacity-60 mb-1">Fecha Seleccionada</p>
                <div className="flex items-center gap-4">
                  <button onClick={prevMonth} className="p-1 hover:bg-white/20 rounded transition-colors">
                    <ChevronLeft size={16} />
                  </button>
                  <span className="font-bold uppercase tracking-widest min-w-[120px]">
                    {format(currentDate, 'MMMM. yyyy', { locale: es })}
                  </span>
                  <button onClick={nextMonth} className="p-1 hover:bg-white/20 rounded transition-colors">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Month Selector */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white rounded-lg p-1 shadow-sm border border-slate-200">
              <button onClick={prevMonth} className="p-2 hover:bg-slate-50 rounded transition-colors">
                <ChevronLeft size={20} />
              </button>
              <span className="font-bold uppercase tracking-widest px-4 text-sm">
                {format(currentDate, 'MMMM', { locale: es })}
              </span>
              <button onClick={nextMonth} className="p-2 hover:bg-slate-50 rounded transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
            <div className="relative group">
              <button className="flex items-center gap-2 bg-white rounded-lg px-4 py-2 shadow-sm border border-slate-200 font-bold text-sm">
                <span>{format(currentDate, 'yyyy')}</span>
                <ChevronDown size={16} />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button 
              onClick={() => setSelectedSport('all')}
              className={cn(
                "px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all",
                selectedSport === 'all' ? "bg-[#003366] text-white shadow-lg" : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
              )}
            >
              Todos los deportes
            </button>
            {(['football', 'athletics', 'basketball', 'tennis'] as SportType[]).map(sport => (
              <button 
                key={sport}
                onClick={() => setSelectedSport(sport)}
                className={cn(
                  "px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all",
                  selectedSport === sport ? "bg-[#003366] text-white shadow-lg" : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
                )}
              >
                {sport === 'football' ? 'Fútbol' : sport === 'athletics' ? 'Atletismo' : sport === 'basketball' ? 'Baloncesto' : 'Tenis'}
              </button>
            ))}
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="relative">
          <div className="grid grid-cols-7 gap-px bg-slate-200 rounded-2xl overflow-hidden shadow-xl border border-slate-200">
            {/* Weekdays */}
            {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(day => (
              <div key={day} className="bg-white p-4 text-center text-[10px] font-bold uppercase tracking-widest text-slate-400">
                {day}
              </div>
            ))}

            {/* Days */}
            {calendarDays.map((day, idx) => {
              const dayKey = format(day, 'yyyy-MM-dd');
              const dayEvents = eventsByDay[dayKey] || [];
              const isCurrentMonth = isSameMonth(day, currentDate);
              const isSelected = selectedDay && isSameDay(day, selectedDay);

              return (
                <div 
                  key={idx}
                  onClick={() => setSelectedDay(day)}
                  className={cn(
                    "min-h-[140px] bg-white p-3 transition-all cursor-pointer relative group",
                    !isCurrentMonth && "bg-slate-50/50",
                    isSelected && "ring-2 ring-[#003366] z-10"
                  )}
                >
                  <div className="flex justify-end mb-2">
                    <span className={cn(
                      "text-sm font-bold",
                      !isCurrentMonth ? "text-slate-300" : "text-slate-600",
                      isSameDay(day, new Date()) && "bg-[#F27D26] text-white w-6 h-6 rounded-full flex items-center justify-center"
                    )}>
                      {format(day, 'd')}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {dayEvents.map((event, eIdx) => (
                      <div 
                        key={eIdx}
                        className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center text-white shadow-sm",
                          SPORT_COLORS[event.type]
                        )}
                        title={event.title}
                      >
                        {SPORT_ICONS[event.type]}
                      </div>
                    ))}
                  </div>

                  {dayEvents.length > 0 && (
                    <div className="mt-2">
                      <p className="text-[10px] font-bold uppercase text-slate-500 truncate">
                        {dayEvents[0].title}
                      </p>
                      {dayEvents.length > 1 && (
                        <p className="text-[9px] font-medium text-slate-400 mt-0.5">
                          + {dayEvents.length - 1} eventos
                        </p>
                      )}
                    </div>
                  )}

                  {/* Special Styling for Marathon Day */}
                  {dayEvents.some(e => e.type === 'marathon') && (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#F27D26]/10 to-transparent pointer-events-none" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Event Details Popover (Floating) */}
          <AnimatePresence>
            {selectedDay && selectedDayEvents.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                className="absolute right-4 bottom-4 w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-20"
              >
                <div className="bg-[#F8FAFC] px-6 py-4 border-bottom border-slate-100 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-800 uppercase tracking-tight">Eventos del {format(selectedDay, 'd')} de {format(selectedDay, 'MMMM', { locale: es })}</h3>
                  </div>
                  <button onClick={() => setSelectedDay(null)} className="p-1 hover:bg-slate-200 rounded-full transition-colors">
                    <X size={16} className="text-slate-400" />
                  </button>
                </div>
                <div className="p-2 max-h-[400px] overflow-y-auto">
                  {selectedDayEvents.map((event, idx) => (
                    <div key={idx} className="p-4 hover:bg-slate-50 rounded-xl transition-colors group">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={cn("w-2 h-2 rounded-full", SPORT_COLORS[event.type])} />
                          <span className="text-xs font-bold text-slate-400">{event.time}</span>
                        </div>
                        {event.isFinal && (
                          <span className="bg-amber-100 text-amber-700 text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Final</span>
                        )}
                      </div>
                      <h4 className="font-bold text-slate-800 mb-1">{event.title}</h4>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500">
                        <MapPin size={12} />
                        <span>{event.location}</span>
                      </div>
                      <div className="mt-4 flex items-center justify-end">
                        <button className="text-[10px] font-bold text-[#003366] uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all">
                          Ver Detalle
                          <ChevronRight size={12} />
                        </button>
                      </div>
                      {idx < selectedDayEvents.length - 1 && <div className="h-px bg-slate-100 mt-4" />}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#003366] text-white mt-12 py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-white/20 rounded flex items-center justify-center transform rotate-45">
                <div className="w-3 h-3 bg-white rounded-sm transform -rotate-45" />
              </div>
              <span className="font-bold text-lg tracking-tight">ARENAS 360</span>
            </div>
            <p className="text-xs opacity-60 leading-relaxed">
              Tu ecosistema deportivo premium con cobertura en tiempo real para todos los eventos de la temporada.
            </p>
          </div>
          
          <div>
            <h5 className="font-bold text-sm uppercase tracking-widest mb-6 opacity-40">Deportes</h5>
            <ul className="space-y-3 text-sm opacity-80">
              <li><a href="#" className="hover:opacity-100 transition-opacity">Fútbol</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Baloncesto</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Tenis</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Atletismo</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-sm uppercase tracking-widest mb-6 opacity-40">Plataforma</h5>
            <ul className="space-y-3 text-sm opacity-80">
              <li><a href="#" className="hover:opacity-100 transition-opacity">En Vivo</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Calendario</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Estadísticas</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Noticias</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-sm uppercase tracking-widest mb-6 opacity-40">Legal</h5>
            <ul className="space-y-3 text-sm opacity-80">
              <li><a href="#" className="hover:opacity-100 transition-opacity">Privacidad</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Términos</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Cookies</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Contacto</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] opacity-40 uppercase tracking-widest">
          <p>© 2026 Arenas 360. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <span>ES</span>
            <span>EN</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
