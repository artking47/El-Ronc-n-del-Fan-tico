import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Ticket, Trophy, Star, Gift, Flame, ArrowLeft, ArrowRight } from 'lucide-react';
import { TeamBadge, TeamIcon } from './TeamLogos';

export default function Calendario({ setActiveTab }) {
  const daysOfWeek = ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Dom'];
  const months = ['Octubre 2026', 'Noviembre 2026', 'Diciembre 2026', 'Enero 2027'];
  const [monthIndex, setMonthIndex] = useState(2); // Default to December 2026
  const activeMonth = months[monthIndex];

  // Config for month offsets (1-indexed starting on Monday, e.g. Monday = 1, Tuesday = 2...)
  const monthConfigs = {
    'Octubre 2026': { startDayColumn: 3, totalDays: 31, defaultSelected: 16 },
    'Noviembre 2026': { startDayColumn: 6, totalDays: 30, defaultSelected: 2 },
    'Diciembre 2026': { startDayColumn: 1, totalDays: 31, defaultSelected: 1 },
    'Enero 2027': { startDayColumn: 4, totalDays: 31, defaultSelected: 10 }
  };

  const currentMonthConfig = monthConfigs[activeMonth];

  // Tracking selected day per month state
  const [selectedDayState, setSelectedDayState] = useState({
    'Octubre 2026': 16,
    'Noviembre 2026': 2,
    'Diciembre 2026': 1,
    'Enero 2027': 10
  });

  const selectedDay = selectedDayState[activeMonth];

  const handleDaySelect = (day) => {
    setSelectedDayState(prev => ({
      ...prev,
      [activeMonth]: day
    }));
  };

  const handlePrevMonth = () => {
    if (monthIndex > 0) {
      setMonthIndex(monthIndex - 1);
    }
  };

  const handleNextMonth = () => {
    if (monthIndex < months.length - 1) {
      setMonthIndex(monthIndex + 1);
    }
  };

  // Comprehensive events database for the entire league timeline (Oct to Jan)
  const eventsByMonth = {
    'Octubre 2026': {
      16: { day: 16, type: 'home', rival: 'Caribes de Anzoátegui', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Juego inaugural de local recibiendo a la tribu oriental en Valencia.' },
      17: { day: 17, type: 'visitor', rival: 'Cardenales de Lara', hora: '7:00 PM', estadio: 'Estadio Antonio Herrera Gutiérrez (Barquisimeto)', precio: '4.00 USD', desc: 'Magallanes visita el nido de los Cardenales en Barquisimeto.' },
      18: { day: 18, type: 'visitor', rival: 'Águilas del Zulia', hora: '7:00 PM', estadio: 'Estadio Luis Aparicio "El Grande" (Maracaibo)', precio: '3.00 USD', desc: 'Primer encuentro de la serie de visitantes frente a las Águilas.' },
      19: { day: 19, type: 'visitor', rival: 'Águilas del Zulia', hora: '4:00 PM', estadio: 'Estadio Luis Aparicio "El Grande" (Maracaibo)', precio: '3.00 USD', desc: 'Cierre de la serie de visitantes en Maracaibo frente a Águilas.' },
      21: { day: 21, type: 'home', rival: 'Cardenales de Lara', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Apoya a la nave en casa en el choque regular frente a Lara.' },
      24: { day: 24, type: 'visitor', rival: 'Cardenales de Lara', hora: '7:00 PM', estadio: 'Estadio Antonio Herrera Gutiérrez (Barquisimeto)', precio: '4.00 USD', desc: 'Duelo en la carretera visitando a Lara en Barquisimeto.' },
      25: { day: 25, type: 'home', rival: 'Bravos de Margarita', hora: '5:30 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Magallanes recibe de local a Bravos en Valencia.' },
      26: { day: 26, type: 'visitor', rival: 'Tigres de Aragua', hora: '7:00 PM', estadio: 'Estadio José Pérez Colmenares (Maracay)', precio: '3.00 USD', desc: 'Choque regional en la carretera visitando a Tigres.' },
      28: { day: 28, type: 'home', rival: 'Caribes de Anzoátegui', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Magallanes se mide en casa frente a la tribu oriental.' },
      29: { day: 29, type: 'visitor', rival: 'Leones del Caracas', hora: '7:00 PM', estadio: 'Estadio Monumental Simón Bolívar (Caracas)', precio: '6.00 USD', desc: '¡Clásico de Eternos Rivales en Caracas! Apoya a la Nave.' },
      30: { day: 30, type: 'visitor', rival: 'Bravos de Margarita', hora: '7:00 PM', estadio: 'Estadio Nueva Esparta (Guatamare)', precio: '2.00 USD', desc: 'Primer encuentro de la serie de visitantes frente a Bravos en Margarita.' },
      31: { day: 31, type: 'visitor', rival: 'Bravos de Margarita', hora: '7:00 PM', estadio: 'Estadio Nueva Esparta (Guatamare)', precio: '2.00 USD', desc: 'Cierre de mes visitando a Bravos en la isla.' }
    },
    'Noviembre 2026': {
      1: { day: 1, type: 'visitor', rival: 'Leones del Caracas', hora: '7:00 PM', estadio: 'Estadio Monumental Simón Bolívar (Caracas)', precio: '6.00 USD', desc: 'Clásico en la carretera contra los melenudos en la capital.' },
      2: { day: 2, type: 'home', rival: 'Tiburones de La Guaira', hora: '5:30 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Apoya a la nave en casa en el duelo contra Tiburones.' },
      4: { day: 4, type: 'home', rival: 'Bravos de Margarita', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Primer duelo de la serie recibiendo a Bravos en Valencia.' },
      5: { day: 5, type: 'home', rival: 'Bravos de Margarita', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Segundo de la serie de local ante Bravos.' },
      6: { day: 6, type: 'home', rival: 'Águilas del Zulia', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Magallanes se mide en casa frente al conjunto rapaz del Zulia.' },
      7: { day: 7, type: 'visitor', rival: 'Tigres de Aragua', hora: '7:00 PM', estadio: 'Estadio José Pérez Colmenares (Maracay)', precio: '3.00 USD', desc: 'Duelo regional visitando a los Tigres de Aragua.' },
      8: { day: 8, type: 'visitor', rival: 'Leones del Caracas', hora: '7:00 PM', estadio: 'Estadio Monumental Simón Bolívar (Caracas)', precio: '6.00 USD', desc: 'Choque del clásico en el Monumental de Caracas.' },
      9: { day: 9, type: 'visitor', rival: 'Leones del Caracas', hora: '4:00 PM', estadio: 'Estadio Monumental Simón Bolívar (Caracas)', precio: '6.00 USD', desc: 'Segundo encuentro del clásico en la capital este fin de semana.' },
      11: { day: 11, type: 'home', rival: 'Tiburones de La Guaira', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Duelo clave recibiendo a los vigentes escualos de La Guaira.' },
      12: { day: 12, type: 'visitor', rival: 'Tiburones de La Guaira', hora: '7:00 PM', estadio: 'Estadio Universitario (Caracas)', precio: '4.00 USD', desc: 'Duelo en la UCV frente a Tiburones en la carretera.' },
      13: { day: 13, type: 'home', rival: 'Leones del Caracas', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '6.00 USD', desc: '¡CLÁSICO EN VALENCIA! El José Bernardo Pérez a reventar para recibir al Caracas.' },
      14: { day: 14, type: 'visitor', rival: 'Tigres de Aragua', hora: '7:00 PM', estadio: 'Estadio José Pérez Colmenares (Maracay)', precio: '3.00 USD', desc: 'Duelo de felinos y marineros en Maracay.' },
      15: { day: 15, type: 'visitor', rival: 'Tigres de Aragua', hora: '5:30 PM', estadio: 'Estadio José Pérez Colmenares (Maracay)', precio: '3.00 USD', desc: 'Segundo choque de la serie de visitantes frente a Tigres.' },
      16: { day: 16, type: 'home', rival: 'Cardenales de Lara', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Magallanes recibe a Cardenales de Lara en Valencia.' },
      18: { day: 18, type: 'visitor', rival: 'Caribes de Anzoátegui', hora: '7:00 PM', estadio: 'Estadio Alfonso Chico Carrasquel (Puerto La Cruz)', precio: '2.50 USD', desc: 'La Nave zarpa al oriente para desafiar a la tribu.' },
      19: { day: 19, type: 'visitor', rival: 'Caribes de Anzoátegui', hora: '7:00 PM', estadio: 'Estadio Alfonso Chico Carrasquel (Puerto La Cruz)', precio: '2.50 USD', desc: 'Segundo duelo de la serie de visitantes frente a Caribes en Puerto La Cruz.' },
      20: { day: 20, type: 'home', rival: 'Bravos de Margarita', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Magallanes se mide en casa frente a Bravos.' },
      21: { day: 21, type: 'home', rival: 'Bravos de Margarita', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Segundo duelo de la serie de local ante Bravos.' },
      22: { day: 22, type: 'home', rival: 'Tiburones de La Guaira', hora: '5:30 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Apoya a la nave en casa en el duelo dominical contra Tiburones.' },
      23: { day: 23, type: 'visitor', rival: 'Tigres de Aragua', hora: '7:00 PM', estadio: 'Estadio José Pérez Colmenares (Maracay)', precio: '3.00 USD', desc: 'Duelo en la carretera visitando a los Tigres en Maracay.' },
      25: { day: 25, type: 'home', rival: 'Cardenales de Lara', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Primer encuentro de la serie de local recibiendo a Lara.' },
      26: { day: 26, type: 'home', rival: 'Cardenales de Lara', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Cierre de la serie en casa frente a Cardenales.' },
      27: { day: 27, type: 'home', rival: 'Águilas del Zulia', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Primer duelo de la serie de local ante Águilas.' },
      28: { day: 28, type: 'home', rival: 'Águilas del Zulia', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Cierre de la serie en casa frente a Águilas.' },
      29: { day: 29, type: 'home', rival: 'Bravos de Margarita', hora: '5:30 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Duelo dominical familiar de local recibiendo a Bravos.' },
      30: { day: 30, type: 'visitor', rival: 'Tiburones de La Guaira', hora: '7:00 PM', estadio: 'Estadio Universitario (Caracas)', precio: '4.00 USD', desc: 'Cierre de mes visitando a Tiburones en la capital.' }
    },
    'Diciembre 2026': {
      1: { day: 1, type: 'derby', title: 'Pepsi HR Derby', rival: 'Festival de Jonrones Pepsi', hora: '6:00 PM', estadio: 'Estadio Monumental Simón Bolívar', precio: '10.00 USD', desc: 'La gran fiesta del batazo largo. Los mejores sluggers de Venezuela se reúnen para un show de cuadrangulares.' },
      2: { day: 2, type: 'home', rival: 'Caribes de Anzoátegui', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Primer duelo de la serie de local ante Caribes.' },
      3: { day: 3, type: 'home', rival: 'Caribes de Anzoátegui', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Cierre de la serie de local frente a Caribes.' },
      4: { day: 4, type: 'home', rival: 'Tigres de Aragua', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Duelo regional de local contra los Tigres de Aragua.' },
      5: { day: 5, type: 'visitor', rival: 'Leones del Caracas', hora: '7:00 PM', estadio: 'Estadio Monumental Simón Bolívar (Caracas)', precio: '6.00 USD', desc: 'Magallanes visita al Caracas en el Monumental.' },
      6: { day: 6, type: 'home', rival: 'Caribes de Anzoátegui', hora: '5:30 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Duelo dominical familiar de local ante Caribes.' },
      7: { day: 7, type: 'home', rival: 'Caribes de Anzoátegui', hora: '5:30 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Cierre de la serie dominical frente a Caribes.' },
      9: { day: 9, type: 'allstar', title: 'Juego de las Estrellas', rival: 'Oriente vs Occidente', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '8.00 USD', desc: 'El Clásico de Mitad de Temporada de la LVBP. Las luminarias del béisbol venezolano se miiden en nuestro propio estadio.' },
      10: { day: 10, type: 'home', rival: 'Leones del Caracas', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '6.00 USD', desc: '¡CLÁSICO EN VALENCIA! Magallanes recibe al Caracas en casa.' },
      12: { day: 12, type: 'home', rival: 'Tiburones de La Guaira', hora: '5:30 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Apoya a la nave en casa en el duelo contra Tiburones.' },
      13: { day: 13, type: 'visitor', rival: 'Águilas del Zulia', hora: '4:00 PM', estadio: 'Estadio Luis Aparicio "El Grande" (Maracaibo)', precio: '3.00 USD', desc: 'Primer encuentro de la serie de visitantes frente a las Águilas.' },
      14: { day: 14, type: 'visitor', rival: 'Águilas del Zulia', hora: '4:00 PM', estadio: 'Estadio Luis Aparicio "El Grande" (Maracaibo)', precio: '3.00 USD', desc: 'Segundo choque de la serie de visitantes en Maracaibo.' },
      15: { day: 15, type: 'home', rival: 'Águilas del Zulia', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Magallanes se mide en casa frente a las Águilas.' },
      17: { day: 17, type: 'visitor', rival: 'Tigres de Aragua', hora: '7:00 PM', estadio: 'Estadio José Pérez Colmenares (Maracay)', precio: '3.00 USD', desc: 'Duelo regional de visitantes en Maracay.' },
      18: { day: 18, type: 'visitor', rival: 'Tigres de Aragua', hora: '7:00 PM', estadio: 'Estadio José Pérez Colmenares (Maracay)', precio: '3.00 USD', desc: 'Cierre de la serie regional visitando a los Tigres.' },
      19: { day: 19, type: 'visitor', rival: 'Cardenales de Lara', hora: '7:00 PM', estadio: 'Estadio Antonio Herrera Gutiérrez (Barquisimeto)', precio: '4.00 USD', desc: 'Magallanes visita a Cardenales en Barquisimeto.' },
      20: { day: 20, type: 'home', rival: 'Tiburones de La Guaira', hora: '5:30 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Duelo dominical familiar de local recibiendo a Tiburones.' },
      21: { day: 21, type: 'visitor', rival: 'Leones del Caracas', hora: '4:00 PM', estadio: 'Estadio Monumental Simón Bolívar (Caracas)', precio: '6.00 USD', desc: 'Clásico en la carretera contra los melenudos en la capital.' },
      24: { day: 24, type: 'navidad', title: 'Receso de Nochebuena', rival: 'Receso LVBP', hora: 'N/A', estadio: 'N/A', precio: 'N/A', desc: 'Pausa del campeonato por las festividades de Nochebuena. ¡Felices Fiestas!' },
      25: { day: 25, type: 'navidad', title: 'Día de Navidad', rival: 'Receso LVBP', hora: 'N/A', estadio: 'N/A', precio: 'N/A', desc: 'Pausa del campeonato por el Día de Navidad. Disfruta en familia.' },
      26: { day: 26, type: 'visitor', rival: 'Tiburones de La Guaira', hora: '7:00 PM', estadio: 'Estadio Universitario (Caracas)', precio: '4.00 USD', desc: 'Duelo de visitantes frente a Tiburones.' },
      27: { day: 27, type: 'home', rival: 'Cardenales de Lara', hora: '5:30 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '5.00 USD', desc: 'Cierre de calendario regular en casa frente a Cardenales.' },
      29: { day: 29, type: 'playin', title: 'Serie Wild Card / Play-In', rival: 'Comodín LVBP', hora: '7:00 PM', estadio: 'Por Definir', precio: '6.00 USD', desc: 'Juego de comodines de la LVBP para el acceso al Round Robin.' },
      30: { day: 30, type: 'playin', title: 'Serie Wild Card / Play-In', rival: 'Comodín LVBP', hora: '7:00 PM', estadio: 'Por Definir', precio: '6.00 USD', desc: 'Juego definitivo de comodines de la LVBP para sellar la clasificación.' }
    },
    'Enero 2027': {
      3: { day: 3, type: 'roundrobin', title: 'Round Robin - Juego 1', rival: 'Cardenales de Lara', hora: '5:30 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '8.00 USD', desc: '¡Comienza el Round Robin! Postemporada en casa recibiendo a la escuadra larense.' },
      5: { day: 5, type: 'roundrobin', title: 'Round Robin - Juego 2', rival: 'Tigres de Aragua', hora: '7:00 PM', estadio: 'Estadio José Pérez Colmenares (Maracay)', precio: '8.00 USD', desc: 'Duelo de postemporada visitando a Tigres en Maracay.' },
      8: { day: 8, type: 'roundrobin', title: 'Round Robin - Juego 3', rival: 'Tiburones de La Guaira', hora: '7:00 PM', estadio: 'Estadio Universitario (Caracas)', precio: '8.00 USD', desc: 'Duelo semifinal en la UCV frente a Tiburones.' },
      10: { day: 10, type: 'roundrobin', title: 'Round Robin - Juego 4', rival: 'Leones del Caracas', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '9.00 USD', desc: 'Primer clásico del todos contra todos recibiendo a los eternos rivales en Valencia.' },
      13: { day: 13, type: 'roundrobin', title: 'Round Robin - Juego 5', rival: 'Cardenales de Lara', hora: '7:00 PM', estadio: 'Estadio Antonio Herrera Gutiérrez (Barquisimeto)', precio: '8.00 USD', desc: 'Enfrentamiento en la carretera de la ronda semifinal.' },
      15: { day: 15, type: 'roundrobin', title: 'Round Robin - Juego 6', rival: 'Tigres de Aragua', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '8.00 USD', desc: 'Magallanes recibe a los Tigres de Aragua en Valencia.' },
      22: { day: 22, type: 'roundrobin', title: 'Serie Final - Juego 1', rival: 'Leones del Caracas', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '15.00 USD', desc: '¡GRAN FINAL DE LA LVBP! Comienza la batalla decisiva por el título nacional en casa.', final: true },
      23: { day: 23, type: 'roundrobin', title: 'Serie Final - Juego 2', rival: 'Leones del Caracas', hora: '7:00 PM', estadio: 'José Bernardo Pérez (Valencia)', precio: '15.00 USD', desc: 'Segundo encuentro de la gran final nacional. ¡Toda Valencia apoyando a la Nave!', final: true },
      25: { day: 25, type: 'visitor', title: 'Serie Final - Juego 3', rival: 'Leones del Caracas', hora: '7:00 PM', estadio: 'Estadio Monumental Simón Bolívar (Caracas)', precio: '12.00 USD', desc: 'La serie final se traslada a la capital para el tercer juego de campeonato.', final: true },
      26: { day: 26, type: 'visitor', title: 'Serie Final - Juego 4', rival: 'Leones del Caracas', hora: '7:00 PM', estadio: 'Estadio Monumental Simón Bolívar (Caracas)', precio: '12.00 USD', desc: 'Cuarto choque de la gran final. ¡Magallanes a un paso de la gloria!', final: true }
    }
  };

  const getEventStyle = (type) => {
    switch (type) {
      case 'home':
        return {
          bg: 'rgba(0, 112, 255, 0.15)',
          border: '2px solid var(--color-primary)',
          color: 'var(--calendar-text-home)',
          tagBg: 'var(--color-primary)',
          tagText: '#FFFFFF',
          label: 'Home Club',
          icon: Trophy,
          glow: '0 0 10px rgba(0, 112, 255, 0.3)'
        };
      case 'visitor':
        return {
          bg: 'rgba(255, 211, 0, 0.12)',
          border: '2px solid var(--color-accent)',
          color: 'var(--calendar-text-visitor)',
          tagBg: 'var(--color-accent)',
          tagText: '#050f21',
          label: 'Visitante',
          icon: Calendar,
          glow: '0 0 10px rgba(255, 211, 0, 0.3)'
        };
      case 'derby':
        return {
          bg: 'linear-gradient(135deg, rgba(239, 68, 68, 0.2) 0%, rgba(251, 191, 36, 0.2) 100%)',
          border: '2px solid #EF4444',
          color: '#FBBF24',
          tagBg: 'linear-gradient(135deg, #EF4444, #FBBF24)',
          tagText: '#050f21',
          label: 'HR Derby',
          icon: Flame,
          glow: '0 0 10px rgba(239, 68, 68, 0.4)'
        };
      case 'allstar':
        return {
          bg: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(168, 85, 247, 0.2) 100%)',
          border: '2px solid #8B5CF6',
          color: '#C084FC',
          tagBg: 'linear-gradient(135deg, #6366F1, #A855F7)',
          tagText: '#FFFFFF',
          label: 'Juego de Estrellas',
          icon: Star,
          glow: '0 0 10px rgba(168, 85, 247, 0.4)'
        };
      case 'navidad':
        return {
          bg: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(239, 68, 68, 0.2) 100%)',
          border: '2px solid #10B981',
          color: '#34D399',
          tagBg: 'linear-gradient(135deg, #10B981, #EF4444)',
          tagText: '#FFFFFF',
          label: 'Juego Navideño',
          icon: Gift,
          glow: '0 0 10px rgba(16, 185, 129, 0.4)'
        };
      case 'roundrobin':
        return {
          bg: 'linear-gradient(135deg, rgba(249, 115, 22, 0.2) 0%, rgba(0, 75, 187, 0.2) 100%)',
          border: '2px solid #F97316',
          color: '#FB923C',
          tagBg: 'linear-gradient(135deg, #F97316, var(--color-primary))',
          tagText: '#FFFFFF',
          label: 'Postemporada',
          icon: Trophy,
          glow: '0 0 10px rgba(249, 115, 22, 0.4)'
        };
      case 'playin':
        return {
          bg: 'linear-gradient(135deg, rgba(71, 85, 105, 0.2) 0%, rgba(30, 41, 59, 0.2) 100%)',
          border: '2px solid #64748B',
          color: '#94A3B8',
          tagBg: '#64748B',
          tagText: '#FFFFFF',
          label: 'Play-In',
          icon: Trophy,
          glow: '0 0 10px rgba(100, 116, 139, 0.4)'
        };
      default:
        return null;
    }
  };

  const activeEvents = eventsByMonth[activeMonth] || {};
  const selectedEvent = activeEvents[selectedDay];

  return (
    <div>
      <div className="section-title-container">
        <h2 className="section-title">
          <Calendar className="section-title-icon" /> Calendario Oficial de la Nave
        </h2>
        
        {/* Month Navigator Control */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', background: '#030914', border: '1px solid var(--color-border)', borderRadius: '8px', padding: '4px 8px' }}>
          <button 
            className="theme-toggle-btn" 
            onClick={handlePrevMonth} 
            disabled={monthIndex === 0}
            style={{ padding: '6px', opacity: monthIndex === 0 ? 0.3 : 1, cursor: monthIndex === 0 ? 'not-allowed' : 'pointer' }}
          >
            <ArrowLeft size={16} />
          </button>
          
          <span className="scoreboard-ticker" style={{ fontSize: '1.05rem', color: 'var(--color-text)', minWidth: '130px', textAlign: 'center' }}>
            {activeMonth}
          </span>
          
          <button 
            className="theme-toggle-btn" 
            onClick={handleNextMonth} 
            disabled={monthIndex === months.length - 1}
            style={{ padding: '6px', opacity: monthIndex === months.length - 1 ? 0.3 : 1, cursor: monthIndex === months.length - 1 ? 'not-allowed' : 'pointer' }}
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Legend Block */}
      <div className="calendar-legend-block">
        {[
          { type: 'home', label: 'Home Club' },
          { type: 'visitor', label: 'Visitante' },
          { type: 'derby', label: 'HR Derby' },
          { type: 'allstar', label: 'Juego de Estrellas' },
          { type: 'navidad', label: 'Navidad' },
          { type: 'playin', label: 'Play-In' },
          { type: 'roundrobin', label: 'Postemporada (RR / Final)' }
        ].map((item) => {
          const style = getEventStyle(item.type);
          return (
            <div key={item.type} className="calendar-legend-item">
              <span
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '3px',
                  background: style.tagBg,
                  border: style.border.replace('2px', '1px'),
                  boxShadow: style.glow || 'none'
                }}
              />
              <span style={{ color: 'var(--color-text-muted)' }}>{item.label}</span>
            </div>
          );
        })}
      </div>

      <div className="calendar-layout">
        
        {/* Literal Grid Calendar */}
        <div className="card jersey-pinstripe calendar-card" style={{ borderTop: '4px solid var(--color-primary)' }}>
          {/* Days of Week Header */}
          <div className="calendar-grid" style={{ textAlign: 'center', marginBottom: '12px' }}>
            {daysOfWeek.map((day) => (
              <span
                key={day}
                className="calendar-header-day"
              >
                {day}
              </span>
            ))}
          </div>

          {/* Monthly Days Grid */}
          <div className="calendar-grid">
            {/* Empty days offsets for start of month */}
            {Array.from({ length: currentMonthConfig.startDayColumn - 1 }).map((_, idx) => (
              <div
                key={`empty-${idx}`}
                style={{
                  aspectRatio: '1',
                  background: 'rgba(0,0,0,0.05)',
                  borderRadius: '8px',
                  opacity: 0.3
                }}
              />
            ))}

            {/* Days list */}
            {Array.from({ length: currentMonthConfig.totalDays }).map((_, idx) => {
              const dayNum = idx + 1;
              const event = activeEvents[dayNum];
              const isSelected = selectedDay === dayNum;
              const style = event ? getEventStyle(event.type) : null;

              return (
                <div
                  key={dayNum}
                  onClick={() => event && handleDaySelect(dayNum)}
                  style={{
                    aspectRatio: '1',
                    background: event ? (isSelected ? style.tagBg : style.bg) : 'rgba(255,255,255,0.01)',
                    border: event ? style.border : '1px solid var(--color-border)',
                    borderRadius: '8px',
                    padding: '8px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: event ? 'pointer' : 'default',
                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: event && isSelected ? style.glow : 'none',
                    transform: isSelected ? 'scale(1.05)' : 'none',
                    position: 'relative'
                  }}
                  className={`calendar-day-cell ${event ? 'stadium-zone-btn' : ''}`}
                >
                  {/* Day Number */}
                  <span
                    className="event-number-label"
                    style={{
                      fontFamily: 'var(--font-condensed)',
                      fontWeight: 800,
                      fontSize: '1rem',
                      color: event ? (isSelected ? style.tagText : 'var(--color-text)') : 'var(--color-text-muted)',
                      alignSelf: 'flex-start'
                    }}
                  >
                    {dayNum}
                  </span>

                  {/* Team monograms or special events rendered in the middle */}
                  {event && (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, width: '100%', marginTop: '4px' }}>
                      {event.type === 'derby' || event.type === 'allstar' || event.type === 'navidad' || event.type === 'playin' ? (
                        <span 
                          className="scoreboard-ticker" 
                          style={{ 
                            fontSize: '0.62rem', 
                            fontWeight: 900, 
                            color: isSelected ? style.tagText : style.color, 
                            textAlign: 'center',
                            lineHeight: '1.1',
                            wordBreak: 'break-word',
                            maxWidth: '100%'
                          }}
                        >
                          {event.type === 'derby' ? 'DERBY' : 
                           event.type === 'allstar' ? 'ALL STAR' : 
                           event.type === 'navidad' ? 'NAVIDAD' : 'PLAY IN'}
                        </span>
                      ) : (
                        <span 
                          className="scoreboard-ticker event-initials" 
                          style={{ 
                            color: isSelected ? style.tagText : style.color, 
                            textAlign: 'center'
                          }}
                        >
                          {event.rival.includes('Caribes') ? 'ANZ' : 
                           event.rival.includes('Cardenales') ? 'LAR' : 
                           event.rival.includes('Leones') ? 'LEO' : 
                           event.rival.includes('Tigres') ? 'ARG' : 
                           event.rival.includes('Tiburones') ? 'TIB' : 
                           event.rival.includes('Bravos') ? 'MAR' : 
                           event.rival.includes('Águilas') ? 'ZUL' : 'OPP'}
                        </span>
                      )}

                      {/* Small iOS handle at the bottom */}
                      <span
                        className="event-text-label"
                        style={{
                          fontSize: '0.6rem',
                          fontWeight: 800,
                          color: isSelected ? style.tagText : style.color,
                          textAlign: 'center',
                          marginTop: '4px',
                          display: 'block',
                          opacity: 0.95
                        }}
                      >
                        {event.type === 'derby' || event.type === 'allstar' ? '★★★★★' : 
                         event.type === 'navidad' ? 'RECESO' : 
                         event.type === 'playin' ? 'COMODÍN' : 
                         (event.type === 'home' ? 'CASA' : 'VISITA')}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Game Details Sidebar */}
        <div style={{ position: 'sticky', top: '100px' }}>
          {selectedEvent ? (
            <div className="card jersey-pinstripe" style={{ padding: '24px', borderTop: `4px solid ${getEventStyle(selectedEvent.type).tagBg}` }}>
              
              {/* Event Type Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span
                  className="athletic-skew"
                  style={{
                    background: getEventStyle(selectedEvent.type).tagBg,
                    color: getEventStyle(selectedEvent.type).tagText,
                    padding: '3px 12px',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    fontWeight: 900
                  }}
                >
                  <span className="skew-inner">{getEventStyle(selectedEvent.type).label}</span>
                </span>
                <span className="scoreboard-ticker" style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                  Día {selectedEvent.day} {activeMonth.split(' ')[0]}
                </span>
              </div>

              {/* Matchup Title */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '20px 0' }}>
                <TeamBadge team="Navegantes del Magallanes" size={48} />
                <span style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-text-muted)', fontFamily: 'var(--font-condensed)' }}>VS</span>
                {selectedEvent.type === 'derby' || selectedEvent.type === 'allstar' ? (
                  <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#FFF' }}>
                    {React.createElement(getEventStyle(selectedEvent.type).icon, { size: 24 })}
                  </div>
                ) : (
                  <TeamBadge team={selectedEvent.rival} size={48} />
                )}
              </div>

              <h3 style={{ fontSize: '1.8rem', marginBottom: '8px', lineHeight: 1.15 }}>
                {selectedEvent.title || `Navegantes vs ${selectedEvent.rival}`}
              </h3>
              
              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.6, marginBottom: '20px' }}>
                {selectedEvent.desc}
              </p>

              {/* Info grid */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem', color: 'var(--color-text)', borderTop: '1px solid var(--color-border)', paddingTop: '16px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Clock size={14} className="logo-accent" />
                  <span style={{ fontWeight: 600 }}>{selectedEvent.hora}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={14} className="logo-accent" />
                  <span style={{ fontWeight: 600, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '240px' }}>{selectedEvent.estadio}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Trophy size={14} className="logo-accent" />
                  <span style={{ fontWeight: 600 }}>Entradas desde: <span style={{ color: 'var(--color-accent)' }}>{selectedEvent.precio}</span></span>
                </div>
              </div>

              {/* Action button */}
              {selectedEvent.type === 'home' || selectedEvent.type === 'navidad' || selectedEvent.type === 'allstar' || (selectedEvent.type === 'roundrobin' && selectedEvent.estadio.includes('Valencia')) ? (
                <button
                  className="btn btn-electric"
                  onClick={() => setActiveTab('entradas')}
                  style={{ width: '100%', padding: '12px' }}
                >
                  <Ticket size={16} />
                  Adquirir Entradas Online
                </button>
              ) : (
                <button
                  className="btn btn-secondary"
                  disabled
                  style={{ width: '100%', cursor: 'not-allowed', opacity: 0.5 }}
                >
                  Transmisión Directa FM
                </button>
              )}

            </div>
          ) : (
            <div className="card" style={{ padding: '24px', textAlign: 'center', color: 'var(--color-text-muted)' }}>
              Selecciona un día del calendario con evento para ver los detalles.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
